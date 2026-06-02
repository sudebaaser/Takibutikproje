package com.takibutik.service;

import com.takibutik.dto.request.PaymentRequest;
import com.takibutik.dto.response.PaymentResponse;
import com.takibutik.entity.*;
import com.takibutik.exception.PaymentFailedException;
import com.takibutik.exception.ResourceNotFoundException;
import com.takibutik.repository.OrderRepository;
import com.takibutik.repository.PaymentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final OrderRepository orderRepository;

    @Transactional(rollbackFor = Exception.class)
    public PaymentResponse processPayment(PaymentRequest request) {
        Order order = orderRepository.findById(request.orderId())
                .orElseThrow(() -> new ResourceNotFoundException("Sipariş", "id", request.orderId()));
        if (paymentRepository.existsByOrder_Id(request.orderId())) {
            throw new PaymentFailedException("Bu sipariş için zaten ödeme yapılmış.");
        }
        if (order.getStatus() == OrderStatus.CANCELLED) {
            throw new PaymentFailedException("İptal edilmiş sipariş için ödeme yapılamaz.");
        }
        if (request.amount().compareTo(order.getTotalAmount()) != 0) {
            throw new PaymentFailedException("Ödeme tutarı sipariş tutarıyla eşleşmiyor. Beklenen: " + order.getTotalAmount());
        }
        PaymentMethod paymentMethod;
        try {
            paymentMethod = PaymentMethod.valueOf(request.method().toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new PaymentFailedException("Geçersiz ödeme yöntemi: " + request.method());
        }
        Payment payment = Payment.builder()
                .order(order)
                .amount(request.amount())
                .method(paymentMethod)
                .status(PaymentStatus.PENDING)
                .transactionRef(UUID.randomUUID().toString())
                .build();
        try {
            payment = paymentRepository.save(payment);
            payment.setStatus(PaymentStatus.COMPLETED);
            payment.setPaidAt(LocalDateTime.now());
            payment = paymentRepository.save(payment);
            order.setStatus(OrderStatus.CONFIRMED);
            orderRepository.save(order);
            return toResponse(payment);
        } catch (Exception e) {
            payment.setStatus(PaymentStatus.FAILED);
            paymentRepository.save(payment);
            throw new PaymentFailedException("Ödeme işlemi başarısız: " + e.getMessage());
        }
    }

    @Transactional(readOnly = true)
    public PaymentResponse findByOrderId(Long orderId) {
        return toResponse(paymentRepository.findByOrder_Id(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Ödeme", "orderId", orderId)));
    }

    @Transactional(readOnly = true)
    public List<PaymentResponse> findAll() {
        return paymentRepository.findAll().stream().map(this::toResponse).collect(Collectors.toList());
    }

    private PaymentResponse toResponse(Payment p) {
        return new PaymentResponse(
                p.getId(), p.getOrder().getId(), p.getAmount(),
                p.getMethod().name(), p.getStatus().name(), p.getTransactionRef(), p.getPaidAt()
        );
    }
}
