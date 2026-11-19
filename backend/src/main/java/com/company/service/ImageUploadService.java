package com.company.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardOpenOption;
import java.util.UUID;

@Service
public class ImageUploadService {

    private static final Logger log = LoggerFactory.getLogger(ImageUploadService.class);
    private static final long MAX_FILE_SIZE = 8L * 1024 * 1024;

    private final Path uploadDirectory;

    public ImageUploadService(@Value("${app.upload-dir:./uploads}") String uploadDirectory) {
        this.uploadDirectory = Path.of(uploadDirectory).toAbsolutePath().normalize();
        try {
            Files.createDirectories(this.uploadDirectory);
            if (!Files.isDirectory(this.uploadDirectory) || !Files.isWritable(this.uploadDirectory)) {
                throw new IOException("Thư mục không phải thư mục ghi được.");
            }
            log.info("Image upload directory is ready: {}", this.uploadDirectory);
        } catch (IOException exception) {
            log.error("Cannot initialize image upload directory: {}", this.uploadDirectory, exception);
            throw new IllegalStateException("Không thể tạo thư mục lưu ảnh.", exception);
        }
    }

    public String store(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Vui lòng chọn một ảnh.");
        }
        if (file.getSize() > MAX_FILE_SIZE) {
            throw new ResponseStatusException(HttpStatus.PAYLOAD_TOO_LARGE, "Ảnh không được lớn hơn 8 MB.");
        }

        final byte[] content;
        try {
            content = file.getBytes();
        } catch (IOException exception) {
            log.warn("Cannot read uploaded image '{}' ({} bytes).", file.getOriginalFilename(), file.getSize(), exception);
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Không thể đọc tệp ảnh.");
        }

        String extension = detectImageExtension(content);
        if (extension == null) {
            throw new ResponseStatusException(HttpStatus.UNSUPPORTED_MEDIA_TYPE,
                    "Định dạng ảnh được hỗ trợ: JPG, PNG, WebP hoặc GIF.");
        }

        String filename = UUID.randomUUID() + extension;
        Path destination = uploadDirectory.resolve(filename).normalize();
        if (!destination.startsWith(uploadDirectory)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Tên tệp ảnh không hợp lệ.");
        }

        try {
            Files.write(destination, content, StandardOpenOption.CREATE_NEW, StandardOpenOption.WRITE);
        } catch (IOException exception) {
            log.error("Cannot write uploaded image to {} (directory writable: {}).", destination,
                    Files.isWritable(uploadDirectory), exception);
            try {
                Files.deleteIfExists(destination);
            } catch (IOException cleanupException) {
                log.warn("Cannot remove partial uploaded image {}.", destination, cleanupException);
            }
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Không thể lưu ảnh lên máy chủ.");
        }
        return "/uploads/" + filename;
    }

    private static String detectImageExtension(byte[] bytes) {
        if (startsWith(bytes, 0xFF, 0xD8, 0xFF)) return ".jpg";
        if (startsWith(bytes, 0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A)) return ".png";
        if (startsWithAscii(bytes, "GIF87a") || startsWithAscii(bytes, "GIF89a")) return ".gif";
        if (bytes.length >= 12 && startsWithAscii(bytes, "RIFF") && asciiAt(bytes, 8, "WEBP")) return ".webp";
        return null;
    }

    private static boolean startsWith(byte[] bytes, int... signature) {
        if (bytes.length < signature.length) return false;
        for (int index = 0; index < signature.length; index++) {
            if ((bytes[index] & 0xFF) != signature[index]) return false;
        }
        return true;
    }

    private static boolean startsWithAscii(byte[] bytes, String signature) {
        return asciiAt(bytes, 0, signature);
    }

    private static boolean asciiAt(byte[] bytes, int offset, String signature) {
        if (bytes.length < offset + signature.length()) return false;
        for (int index = 0; index < signature.length(); index++) {
            if (bytes[offset + index] != (byte) signature.charAt(index)) return false;
        }
        return true;
    }
}
