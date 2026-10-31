package com.company.controller;

import com.company.dto.ServiceResponseDTO;
import com.company.service.ServiceService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * UC-2.1.1.5: API Endpoint {@code GET /api/v1/services}.
 */
@RestController
@RequestMapping("/api/v1/services")
public class ServiceController {

    private final ServiceService serviceService;

    public ServiceController(ServiceService serviceService) {
        this.serviceService = serviceService;
    }

    @GetMapping
    public List<ServiceResponseDTO> getServices() {
        return serviceService.getAllServices();
    }
}
