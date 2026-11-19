package com.company.controller;

import com.company.service.ImageUploadService;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

/** Ảnh được tải lên bằng phiên quản trị rồi phục vụ công khai qua /uploads/**. */
@RestController
@RequestMapping("/api/v1/admin/uploads")
public class AdminImageUploadController {

    private final ImageUploadService imageUploadService;

    public AdminImageUploadController(ImageUploadService imageUploadService) {
        this.imageUploadService = imageUploadService;
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public UploadImageResponse upload(@RequestParam("file") MultipartFile file) {
        return new UploadImageResponse(imageUploadService.store(file));
    }

    public record UploadImageResponse(String path) {}
}
