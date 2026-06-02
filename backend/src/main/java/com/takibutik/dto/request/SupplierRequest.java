package com.takibutik.dto.request;

import jakarta.validation.constraints.*;

public record SupplierRequest(
    @NotBlank @Size(max = 255) String name,
    @Size(max = 255) String contactName,
    @Size(max = 50) String phone,
    @Email @Size(max = 255) String email,
    Long addressId
) {}
