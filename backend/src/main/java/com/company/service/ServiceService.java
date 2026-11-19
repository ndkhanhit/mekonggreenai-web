package com.company.service;

import com.company.dto.ServiceResponseDTO;
import com.company.dto.ServiceUpsertRequest;
import com.company.entity.Service;
import com.company.exception.ResourceNotFoundException;
import com.company.repository.ServiceRepository;
import org.springframework.cache.annotation.CacheEvict;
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

    public static final String CACHE_SERVICES = "services_v2";

    private final ServiceRepository serviceRepository;

    public ServiceService(ServiceRepository serviceRepository) {
        this.serviceRepository = serviceRepository;
    }

    @Transactional(readOnly = true)
    @Cacheable(cacheNames = CACHE_SERVICES, key = "'all'")
    public List<ServiceResponseDTO> getAllServices() {
        return serviceRepository.findAllByPublishedTrueOrderByIdAsc()
                .stream()
                .map(ServiceResponseDTO::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<ServiceResponseDTO> getAllServicesForAdmin() {
        return serviceRepository.findAllByOrderByIdAsc()
                .stream()
                .map(ServiceResponseDTO::from)
                .toList();
    }

    @Transactional
    @CacheEvict(cacheNames = CACHE_SERVICES, allEntries = true)
    public ServiceResponseDTO createService(ServiceUpsertRequest request) {
        Service service = new Service(
                request.title().trim(),
                request.description().trim(),
                request.icon().trim(),
                request.published()
        );
        return ServiceResponseDTO.from(serviceRepository.save(service));
    }

    @Transactional
    @CacheEvict(cacheNames = CACHE_SERVICES, allEntries = true)
    public ServiceResponseDTO updateService(long id, ServiceUpsertRequest request) {
        Service service = serviceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Dịch vụ", id));
        service.update(
                request.title().trim(),
                request.description().trim(),
                request.icon().trim(),
                request.published()
        );
        return ServiceResponseDTO.from(service);
    }

    @Transactional
    @CacheEvict(cacheNames = CACHE_SERVICES, allEntries = true)
    public void deleteService(long id) {
        if (!serviceRepository.existsById(id)) {
            throw new ResourceNotFoundException("Dịch vụ", id);
        }
        serviceRepository.deleteById(id);
    }
}
