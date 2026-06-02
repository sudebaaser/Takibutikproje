package com.takibutik.dto.response;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record ProductResponse(
    Long id,
    String name,
    String description,
    BigDecimal price,
    Integer stockQty,
    String sku,
    String brandName,
    String categoryName,
    String supplierName,
    String imageUrl,
    LocalDateTime createdAt
) {}
