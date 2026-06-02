package com.takibutik.service;

import com.takibutik.dto.request.SupplierRequest;
import com.takibutik.dto.response.SupplierResponse;
import com.takibutik.entity.Supplier;
import com.takibutik.exception.ResourceNotFoundException;
import com.takibutik.repository.SupplierRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class SupplierService {

    private final SupplierRepository supplierRepository;

    public List<SupplierResponse> findAll() {
        return supplierRepository.findAll().stream().map(this::toResponse).collect(Collectors.toList());
    }

    public SupplierResponse findById(Long id) {
        return toResponse(supplierRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Tedarikçi", "id", id)));
    }

    @Transactional
    public SupplierResponse create(SupplierRequest request) {
        Supplier supplier = Supplier.builder()
                .name(request.name()).contactName(request.contactName())
                .phone(request.phone()).email(request.email()).build();
        return toResponse(supplierRepository.save(supplier));
    }

    @Transactional
    public SupplierResponse update(Long id, SupplierRequest request) {
        Supplier supplier = supplierRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Tedarikçi", "id", id));
        supplier.setName(request.name());
        supplier.setContactName(request.contactName());
        supplier.setPhone(request.phone());
        supplier.setEmail(request.email());
        return toResponse(supplierRepository.save(supplier));
    }

    @Transactional
    public void delete(Long id) {
        if (!supplierRepository.existsById(id)) throw new ResourceNotFoundException("Tedarikçi", "id", id);
        supplierRepository.deleteById(id);
    }

    private SupplierResponse toResponse(Supplier s) {
        return new SupplierResponse(s.getId(), s.getName(), s.getContactName(), s.getPhone(), s.getEmail());
    }
}
