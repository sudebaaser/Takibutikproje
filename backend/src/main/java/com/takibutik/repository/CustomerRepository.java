package com.takibutik.repository;

import com.takibutik.entity.Customer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface CustomerRepository extends JpaRepository<Customer, Long> {
    Optional<Customer> findByUser_Id(Long userId);
    Optional<Customer> findByUser_Username(String username);

    @Query("SELECT c, SUM(o.totalAmount) as totalSpent FROM Customer c JOIN Order o ON o.customer.id = c.id WHERE o.status = 'DELIVERED' GROUP BY c ORDER BY totalSpent DESC")
    List<Object[]> findTop8CustomersByTotalSpending(org.springframework.data.domain.Pageable pageable);
}
