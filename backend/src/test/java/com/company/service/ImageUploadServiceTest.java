package com.company.service;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.web.server.ResponseStatusException;

import javax.imageio.ImageIO;
import java.awt.image.BufferedImage;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class ImageUploadServiceTest {

    @TempDir
    Path temporaryDirectory;

    @Test
    void storesValidImageInConfiguredDirectoryAndReturnsPublicPath() throws IOException {
        Path uploadDirectory = temporaryDirectory.resolve("uploads");
        ImageUploadService service = new ImageUploadService(uploadDirectory.toString());
        byte[] onePixelPng = createOnePixelPng();
        MockMultipartFile file = new MockMultipartFile("file", "pixel.png", "image/png", onePixelPng);

        String publicPath = service.store(file);

        assertTrue(publicPath.matches("/uploads/[0-9a-f-]+\\.png"));
        Path storedImage = uploadDirectory.resolve(publicPath.substring("/uploads/".length()));
        assertArrayEquals(onePixelPng, Files.readAllBytes(storedImage));
        assertNotNull(ImageIO.read(storedImage.toFile()), "Stored image must remain decodable.");
    }

    private static byte[] createOnePixelPng() throws IOException {
        BufferedImage image = new BufferedImage(1, 1, BufferedImage.TYPE_INT_ARGB);
        ByteArrayOutputStream output = new ByteArrayOutputStream();
        ImageIO.write(image, "png", output);
        return output.toByteArray();
    }

    @Test
    void rejectsUnsupportedFileContentsWith415() {
        ImageUploadService service = new ImageUploadService(temporaryDirectory.resolve("uploads").toString());
        MockMultipartFile file = new MockMultipartFile("file", "notes.txt", "text/plain", "not an image".getBytes());

        ResponseStatusException exception = assertThrows(ResponseStatusException.class, () -> service.store(file));

        assertEquals(415, exception.getStatusCode().value());
    }

    @Test
    void rejectsEmptyFileWith400() {
        ImageUploadService service = new ImageUploadService(temporaryDirectory.resolve("uploads").toString());
        MockMultipartFile file = new MockMultipartFile("file", "empty.gif", "image/gif", new byte[0]);

        ResponseStatusException exception = assertThrows(ResponseStatusException.class, () -> service.store(file));

        assertEquals(400, exception.getStatusCode().value());
    }

    @Test
    void rejectsFilesOverEightMegabytesWith413() {
        ImageUploadService service = new ImageUploadService(temporaryDirectory.resolve("uploads").toString());
        byte[] oversized = new byte[8 * 1024 * 1024 + 1];
        MockMultipartFile file = new MockMultipartFile("file", "large.gif", "image/gif", oversized);

        ResponseStatusException exception = assertThrows(ResponseStatusException.class, () -> service.store(file));

        assertEquals(413, exception.getStatusCode().value());
    }
}
