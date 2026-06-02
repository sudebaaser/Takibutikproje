package com.takibutik.dto.response;

public record CustomerResponse(
    Long id,
    Long userId,
    String firstName,
    String lastName,
    String fullName,
    String phone,
    String email
) {}
