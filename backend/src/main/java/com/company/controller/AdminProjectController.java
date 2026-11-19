package com.company.controller;

import com.company.dto.ProjectResponseDTO;
import com.company.dto.ProjectUpsertRequest;
import com.company.service.ProjectService;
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

/** API quản trị sản phẩm và portfolio; được bảo vệ bởi AdminAuthenticationInterceptor. */
@RestController
@RequestMapping("/api/v1/admin/projects")
public class AdminProjectController {

    private final ProjectService projectService;

    public AdminProjectController(ProjectService projectService) {
        this.projectService = projectService;
    }

    @GetMapping
    public List<ProjectResponseDTO> listProjects() {
        return projectService.getAllProjectsForAdmin();
    }

    @PostMapping
    public ProjectResponseDTO createProject(@Valid @RequestBody ProjectUpsertRequest request) {
        return projectService.createProject(request);
    }

    @PutMapping("/{id}")
    public ProjectResponseDTO updateProject(
            @PathVariable long id,
            @Valid @RequestBody ProjectUpsertRequest request
    ) {
        return projectService.updateProject(id, request);
    }

    @DeleteMapping("/{id}")
    public void deleteProject(@PathVariable long id) {
        projectService.deleteProject(id);
    }
}
