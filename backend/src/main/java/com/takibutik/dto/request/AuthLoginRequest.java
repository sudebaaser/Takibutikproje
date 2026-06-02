package com.takibutik.dto.request;

import jakarta.validation.constraints.*;

public record AuthLoginRequest(
    @NotBlank String username,
    @NotBlank String password
) {}
