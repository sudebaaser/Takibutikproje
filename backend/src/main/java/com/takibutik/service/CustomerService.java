package com.takibutik.service;

import com.takibutik.dto.request.CustomerRequest;
import com.takibutik.dto.response.CustomerResponse;
import com.takibutik.entity.Customer;
import com.takibutik.entity.User;
import com.takibutik.exception.ResourceNotFoundException;
import com.takibutik.repository.CustomerRepository;
import com.takibutik.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class CustomerService {

    private final CustomerRepository customerRepository;
    private final UserRepository userRepository;

    public List<CustomerResponse> findAll() {
        return customerRepository.findAll().stream().map(this::toResponse).collect(Collectors.toList());
    }

    public CustomerResponse findById(Long id) {
        return toResponse(customerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Müşteri", "id", id)));
    }

    public CustomerResponse findByUsername(String username) {
        return toResponse(customerRepository.findByUser_Username(username)
                .orElseThrow(() -> new ResourceNotFoundException("Müşteri", "username", username)));
    }

    public List<CustomerResponse> findTop8BySpending() {
        return customerRepository.findTop8CustomersByTotalSpending(PageRequest.of(0, 8)).stream()
                .map(row -> toResponse((Customer) row[0]))
                .collect(Collectors.toList());
    }

    @Transactional
    public CustomerResponse create(CustomerRequest request) {
        User user = userRepository.findById(request.userId())
                .orElseThrow(() -> new ResourceNotFoundException("Kullanıcı", "id", request.userId()));
        Customer customer = Customer.builder()
                .user(user).firstName(request.firstName()).lastName(request.lastName()).phone(request.phone()).build();
        return toResponse(customerRepository.save(customer));
    }

    @Transactional
    public CustomerResponse update(Long id, CustomerRequest request) {
        Customer customer = customerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Müşteri", "id", id));
        customer.setFirstName(request.firstName());
        customer.setLastName(request.lastName());
        customer.setPhone(request.phone());
        return toResponse(customerRepository.save(customer));
    }

    @Transactional
    public void delete(Long id) {
        if (!customerRepository.existsById(id)) throw new ResourceNotFoundException("Müşteri", "id", id);
        customerRepository.deleteById(id);
    }

    private CustomerResponse toResponse(Customer c) {
        return new CustomerResponse(
                c.getId(), c.getUser().getId(), c.getFirstName(), c.getLastName(),
                c.getFirstName() + " " + c.getLastName(), c.getPhone(), c.getUser().getEmail()
        );
    }
}
