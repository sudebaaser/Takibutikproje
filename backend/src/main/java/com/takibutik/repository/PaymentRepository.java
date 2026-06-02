package com.takibutik.repository;

import com.takibutik.entity.Payment;
import com.takibutik.entity.PaymentStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface PaymentRepository extends JpaRepository<Payment, Long> {
    Optional<Payment> findByOrder_Id(Long orderId);
    List<Payment> findByStatus(PaymentStatus status);
    boolean existsByOrder_Id(Long orderId);
}
