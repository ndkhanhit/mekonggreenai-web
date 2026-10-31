package com.company.service;

import com.company.dto.ServiceResponseDTO;
import com.company.repository.ServiceRepository;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * UC-2.1.1.4: Logic truy vấn danh sách dịch vụ.
 * <p>
 * Dùng tên đầy đủ của annotation vì entity {@code com.company.entity.Service} trùng tên.
 */
@org.springframework.stereotype.Service
public class ServiceService {

    public static final String CACHE_SERVICES = "services";

    private final ServiceRepository serviceRepository;

    public ServiceService(ServiceRepository serviceRepository) {
        this.serviceRepository = serviceRepository;
    }

    @Transactional(readOnly = true)
    @Cacheable(cacheNames = CACHE_SERVICES, key = "'all'")
    public List<ServiceResponseDTO> getAllServices() {
        return serviceRepository.findAllByOrderByIdAsc()
                .stream()
                .map(ServiceResponseDTO::from)
                .toList();
    }
}
