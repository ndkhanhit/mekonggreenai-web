package com.company.service;

import com.company.dto.ProjectResponseDTO;
import com.company.dto.ProjectUpsertRequest;
import com.company.entity.Project;
import com.company.exception.ResourceNotFoundException;
import com.company.repository.ProjectRepository;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.cache.annotation.Caching;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * UC-3.1.1.3: Logic lấy danh sách tất cả dự án và chi tiết dự án theo ID.
 */
@Service
public class ProjectService {

    public static final String CACHE_PROJECTS = "projects_v2";
    public static final String CACHE_PROJECT_DETAIL = "project_v2";

    private final ProjectRepository projectRepository;

    public ProjectService(ProjectRepository projectRepository) {
        this.projectRepository = projectRepository;
    }

    @Transactional(readOnly = true)
    @Cacheable(cacheNames = CACHE_PROJECTS, key = "'all'")
    public List<ProjectResponseDTO> getAllProjects() {
        return projectRepository.findAllByPublishedTrueOrderByFeaturedDescCreatedAtDesc()
                .stream()
                .map(ProjectResponseDTO::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<ProjectResponseDTO> getAllProjectsForAdmin() {
        return projectRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(ProjectResponseDTO::from)
                .toList();
    }

    @Transactional(readOnly = true)
    @Cacheable(cacheNames = CACHE_PROJECT_DETAIL, key = "#id")
    public ProjectResponseDTO getProjectById(Long id) {
        return projectRepository.findByIdAndPublishedTrue(id)
                .map(ProjectResponseDTO::from)
                .orElseThrow(() -> new ResourceNotFoundException("Dự án", id));
    }

    @Transactional
    @Caching(evict = {
            @CacheEvict(cacheNames = CACHE_PROJECTS, allEntries = true),
            @CacheEvict(cacheNames = CACHE_PROJECT_DETAIL, allEntries = true)
    })
    public ProjectResponseDTO createProject(ProjectUpsertRequest request) {
        Project project = new Project();
        apply(project, request);
        return ProjectResponseDTO.from(projectRepository.save(project));
    }

    @Transactional
    @Caching(evict = {
            @CacheEvict(cacheNames = CACHE_PROJECTS, allEntries = true),
            @CacheEvict(cacheNames = CACHE_PROJECT_DETAIL, allEntries = true)
    })
    public ProjectResponseDTO updateProject(long id, ProjectUpsertRequest request) {
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Dự án", id));
        apply(project, request);
        return ProjectResponseDTO.from(project);
    }

    @Transactional
    @Caching(evict = {
            @CacheEvict(cacheNames = CACHE_PROJECTS, allEntries = true),
            @CacheEvict(cacheNames = CACHE_PROJECT_DETAIL, allEntries = true)
    })
    public void deleteProject(long id) {
        if (!projectRepository.existsById(id)) {
            throw new ResourceNotFoundException("Dự án", id);
        }
        projectRepository.deleteById(id);
    }

    private static void apply(Project project, ProjectUpsertRequest request) {
        project.update(
                request.name().trim(),
                request.client().trim(),
                request.description().trim(),
                String.join(",", request.technologies().stream().map(String::trim).toList()),
                request.imageUrl() == null || request.imageUrl().isBlank() ? null : request.imageUrl().trim(),
                String.join("\n", request.results().stream().map(String::trim).toList()),
                request.challenge() == null ? "" : request.challenge().trim(),
                request.solution() == null ? "" : request.solution().trim(),
                request.category().trim(),
                request.featured(),
                request.published()
        );
    }
}
