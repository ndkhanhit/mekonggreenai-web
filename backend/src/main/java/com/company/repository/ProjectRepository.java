package com.company.repository;

import com.company.entity.Project;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * UC-3.1.1.2: Repository truy cập bảng {@code projects}.
 */
@Repository
public interface ProjectRepository extends JpaRepository<Project, Long> {

    List<Project> findAllByOrderByCreatedAtDesc();

    List<Project> findAllByPublishedTrueOrderByFeaturedDescCreatedAtDesc();

    java.util.Optional<Project> findByIdAndPublishedTrue(Long id);
}
