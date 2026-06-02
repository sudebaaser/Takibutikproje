package com.takibutik.repository;

import com.takibutik.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CategoryRepository extends JpaRepository<Category, Long> {
    List<Category> findByParentIsNull();
    List<Category> findByParent_Id(Long parentId);
    boolean existsByName(String name);
}
