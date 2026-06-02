package com.takibutik.service;

import com.takibutik.dto.request.OrderRequest;
import com.takibutik.dto.response.OrderItemResponse;
import com.takibutik.dto.response.OrderResponse;
import com.takibutik.entity.*;
import com.takibutik.exception.InsufficientStockException;
import com.takibutik.exception.ResourceNotFoundException;
import com.takibutik.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class OrderService {

    private final OrderRepository orderRepository;
    private final CustomerRepository customerRepository;
    private final ProductRepository productRepository;

    public List<OrderResponse> findAll() {
        return orderRepository.findAll().stream().map(this::toResponse).collect(Collectors.toList());
    }

    public OrderResponse findById(Long id) {
        return toResponse(orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Sipariş", "id", id)));
    }

    public List<OrderResponse> findByCustomerId(Long customerId) {
        return orderRepository.findByCustomer_Id(customerId).stream().map(this::toResponse).collect(Collectors.toList());
    }

    @Transactional
    public OrderResponse create(OrderRequest request) {
        Customer customer = customerRepository.findById(request.customerId())
                .orElseThrow(() -> new ResourceNotFoundException("Müşteri", "id", request.customerId()));
        List<OrderItem> items = new ArrayList<>();
        BigDecimal total = BigDecimal.ZERO;
        Order order = Order.builder().customer(customer).status(OrderStatus.PENDING)
                .totalAmount(BigDecimal.ZERO).items(items).build();
        Order savedOrder = orderRepository.save(order);
        for (var itemReq : request.items()) {
            Product product = productRepository.findById(itemReq.productId())
                    .orElseThrow(() -> new ResourceNotFoundException("Ürün", "id", itemReq.productId()));
            if (product.getStockQty() < itemReq.quantity()) {
                throw new InsufficientStockException(product.getName(), itemReq.quantity(), product.getStockQty());
            }
            product.setStockQty(product.getStockQty() - itemReq.quantity());
            productRepository.save(product);
            BigDecimal itemTotal = product.getPrice().multiply(BigDecimal.valueOf(itemReq.quantity()));
            total = total.add(itemTotal);
            OrderItem item = OrderItem.builder().order(savedOrder).product(product)
                    .quantity(itemReq.quantity()).unitPrice(product.getPrice()).build();
            items.add(item);
        }
        savedOrder.setItems(items);
        savedOrder.setTotalAmount(total);
        return toResponse(orderRepository.save(savedOrder));
    }

    @Transactional
    public OrderResponse updateStatus(Long id, String status) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Sipariş", "id", id));
        order.setStatus(OrderStatus.valueOf(status.toUpperCase()));
        return toResponse(orderRepository.save(order));
    }

    private OrderResponse toResponse(Order o) {
        List<OrderItemResponse> itemResponses = o.getItems() == null ? List.of() : o.getItems().stream()
                .map(i -> new OrderItemResponse(
                        i.getId(), i.getProduct().getId(), i.getProduct().getName(), i.getQuantity(), i.getUnitPrice(),
                        i.getUnitPrice().multiply(BigDecimal.valueOf(i.getQuantity()))))
                .collect(Collectors.toList());
        return new OrderResponse(
                o.getId(), o.getCustomer().getId(),
                o.getCustomer().getFirstName() + " " + o.getCustomer().getLastName(),
                o.getStatus().name(), o.getTotalAmount(), o.getCreatedAt(), itemResponses
        );
    }
}
