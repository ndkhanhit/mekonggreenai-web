package com.company.repository;

import com.company.entity.Service;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * UC-2.1.1.3: Repository truy cập bảng {@code services}.
 */
@Repository
public interface ServiceRepository extends JpaRepository<Service, Long> {

    List<Service> findAllByOrderByIdAsc();

    List<Service> findAllByPublishedTrueOrderByIdAsc();
}
