package com.company.service;

import com.company.dto.ProjectResponseDTO;
import com.company.exception.ResourceNotFoundException;
import com.company.repository.ProjectRepository;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * UC-3.1.1.3: Logic lấy danh sách tất cả dự án và chi tiết dự án theo ID.
 */
@Service
public class ProjectService {

    public static final String CACHE_PROJECTS = "projects";
    public static final String CACHE_PROJECT_DETAIL = "project";

    private final ProjectRepository projectRepository;

    public ProjectService(ProjectRepository projectRepository) {
        this.projectRepository = projectRepository;
    }

    @Transactional(readOnly = true)
    @Cacheable(cacheNames = CACHE_PROJECTS, key = "'all'")
    public List<ProjectResponseDTO> getAllProjects() {
        return projectRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(ProjectResponseDTO::from)
                .toList();
    }

    @Transactional(readOnly = true)
    @Cacheable(cacheNames = CACHE_PROJECT_DETAIL, key = "#id")
    public ProjectResponseDTO getProjectById(Long id) {
        return projectRepository.findById(id)
                .map(ProjectResponseDTO::from)
                .orElseThrow(() -> new ResourceNotFoundException("Dự án", id));
    }
}
