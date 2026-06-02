package com.takibutik.repository;

import com.takibutik.entity.Order;
import com.takibutik.entity.OrderStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByCustomer_Id(Long customerId);
    List<Order> findByCustomer_IdAndStatus(Long customerId, OrderStatus status);
    List<Order> findByStatus(OrderStatus status);
    List<Order> findByCustomer_User_Username(String username);
}
