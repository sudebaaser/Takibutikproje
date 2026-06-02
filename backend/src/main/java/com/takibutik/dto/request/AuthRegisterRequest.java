package com.takibutik.dto.request;

import jakarta.validation.constraints.*;

public record AuthRegisterRequest(
    @NotBlank @Size(min = 3, max = 50) String username,
    @NotBlank @Email String email,
    @NotBlank @Size(min = 6, max = 100) String password
) {}
