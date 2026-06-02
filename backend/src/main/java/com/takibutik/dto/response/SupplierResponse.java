package com.takibutik.dto.response;

public record SupplierResponse(
    Long id,
    String name,
    String contactName,
    String phone,
    String email
) {}
