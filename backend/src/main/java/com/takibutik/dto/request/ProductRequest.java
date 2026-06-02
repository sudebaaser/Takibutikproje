package com.takibutik.dto.request;

import jakarta.validation.constraints.*;

import java.math.BigDecimal;

public record ProductRequest(
    @NotBlank @Size(max = 255) String name,
    String description,
    @NotNull @Positive BigDecimal price,
    @NotNull @Min(0) Integer stockQty,
    @Size(max = 100) String sku,
    Long brandId,
    Long categoryId,
    Long supplierId,
    @Size(max = 500) String imageUrl
) {}
