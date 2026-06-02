package com.takibutik.dto.request;

import jakarta.validation.constraints.*;

public record CustomerRequest(
    @NotBlank @Size(max = 100) String firstName,
    @NotBlank @Size(max = 100) String lastName,
    @Size(max = 50) String phone,
    @NotNull Long userId
) {}
