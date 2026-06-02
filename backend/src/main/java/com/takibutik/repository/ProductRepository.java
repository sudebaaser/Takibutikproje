package com.takibutik.repository;

import com.takibutik.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByPriceBetween(BigDecimal minPrice, BigDecimal maxPrice);
    List<Product> findByBrand_Name(String brandName);
    List<Product> findByBrand_Id(Long brandId);
    List<Product> findByCategory_Id(Long categoryId);
    List<Product> findByNameContainingIgnoreCase(String name);
    List<Product> findByStockQtyGreaterThan(Integer quantity);
    Optional<Product> findBySku(String sku);

    @Query("SELECT p FROM Product p WHERE p.category.id = :categoryId AND p.price BETWEEN :minPrice AND :maxPrice AND p.brand.id = :brandId")
    List<Product> findByCategoryIdAndPriceRangeAndBrand(Long categoryId, BigDecimal minPrice, BigDecimal maxPrice, Long brandId);

    @Query("SELECT p FROM Product p ORDER BY p.createdAt DESC")
    List<Product> findLatestProducts(org.springframework.data.domain.Pageable pageable);
}
