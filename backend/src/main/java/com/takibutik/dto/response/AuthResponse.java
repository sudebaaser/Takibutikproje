package com.takibutik.dto.response;

import java.util.Set;

public record AuthResponse(
    String token,
    String username,
    String email,
    Set<String> roles
) {}
