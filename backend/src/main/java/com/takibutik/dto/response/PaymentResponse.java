package com.takibutik.dto.response;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record PaymentResponse(
    Long id,
    Long orderId,
    BigDecimal amount,
    String method,
    String status,
    String transactionRef,
    LocalDateTime paidAt
) {}
