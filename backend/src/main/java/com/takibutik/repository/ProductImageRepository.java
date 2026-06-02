package com.takibutik.repository;

import com.takibutik.entity.ProductImage;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ProductImageRepository extends JpaRepository<ProductImage, Long> {
    List<ProductImage> findByProduct_Id(Long productId);
    Optional<ProductImage> findByProduct_IdAndIsPrimary(Long productId, Boolean isPrimary);
}
