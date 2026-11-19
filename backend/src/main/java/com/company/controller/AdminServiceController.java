package com.company.controller;

import com.company.dto.ServiceResponseDTO;
import com.company.dto.ServiceUpsertRequest;
import com.company.service.ServiceService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/** API quản trị nội dung dịch vụ; được bảo vệ bởi AdminAuthenticationInterceptor. */
@RestController
@RequestMapping("/api/v1/admin/services")
public class AdminServiceController {

    private final ServiceService serviceService;

    public AdminServiceController(ServiceService serviceService) {
        this.serviceService = serviceService;
    }

    @GetMapping
    public List<ServiceResponseDTO> listServices() {
        return serviceService.getAllServicesForAdmin();
    }

    @PostMapping
    public ServiceResponseDTO createService(@Valid @RequestBody ServiceUpsertRequest request) {
        return serviceService.createService(request);
    }

    @PutMapping("/{id}")
    public ServiceResponseDTO updateService(
            @PathVariable long id,
            @Valid @RequestBody ServiceUpsertRequest request
    ) {
        return serviceService.updateService(id, request);
    }

    @DeleteMapping("/{id}")
    public void deleteService(@PathVariable long id) {
        serviceService.deleteService(id);
    }
}
