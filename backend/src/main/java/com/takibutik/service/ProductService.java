package com.takibutik.service;

import com.takibutik.dto.request.ProductRequest;
import com.takibutik.dto.response.ProductResponse;
import com.takibutik.entity.*;
import com.takibutik.exception.ResourceNotFoundException;
import com.takibutik.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ProductService {

    private final ProductRepository productRepository;
    private final BrandRepository brandRepository;
    private final CategoryRepository categoryRepository;
    private final SupplierRepository supplierRepository;

    public List<ProductResponse> findAll() {
        return productRepository.findAll().stream().map(this::toResponse).collect(Collectors.toList());
    }

    public ProductResponse findById(Long id) {
        return toResponse(productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Ürün", "id", id)));
    }

    public List<ProductResponse> findByCategory(Long categoryId) {
        return productRepository.findByCategory_Id(categoryId).stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<ProductResponse> findByBrand(Long brandId) {
        return productRepository.findByBrand_Id(brandId).stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<ProductResponse> findByPriceRange(BigDecimal min, BigDecimal max) {
        return productRepository.findByPriceBetween(min, max).stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<ProductResponse> search(String name) {
        return productRepository.findByNameContainingIgnoreCase(name).stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<ProductResponse> findLatest(int count) {
        return productRepository.findLatestProducts(PageRequest.of(0, count)).stream().map(this::toResponse).collect(Collectors.toList());
    }

    @Transactional
    public ProductResponse create(ProductRequest request) {
        Product product = buildProduct(new Product(), request);
        return toResponse(productRepository.save(product));
    }

    @Transactional
    public ProductResponse update(Long id, ProductRequest request) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Ürün", "id", id));
        buildProduct(product, request);
        return toResponse(productRepository.save(product));
    }

    @Transactional
    public void delete(Long id) {
        if (!productRepository.existsById(id)) {
            throw new ResourceNotFoundException("Ürün", "id", id);
        }
        productRepository.deleteById(id);
    }

    private Product buildProduct(Product product, ProductRequest request) {
        product.setName(request.name());
        product.setDescription(request.description());
        product.setPrice(request.price());
        product.setStockQty(request.stockQty());
        product.setSku(request.sku());
        product.setImageUrl(request.imageUrl());
        if (request.brandId() != null) {
            product.setBrand(brandRepository.findById(request.brandId())
                    .orElseThrow(() -> new ResourceNotFoundException("Marka", "id", request.brandId())));
        }
        if (request.categoryId() != null) {
            product.setCategory(categoryRepository.findById(request.categoryId())
                    .orElseThrow(() -> new ResourceNotFoundException("Kategori", "id", request.categoryId())));
        }
        if (request.supplierId() != null) {
            product.setSupplier(supplierRepository.findById(request.supplierId())
                    .orElseThrow(() -> new ResourceNotFoundException("Tedarikçi", "id", request.supplierId())));
        }
        return product;
    }

    private ProductResponse toResponse(Product p) {
        return new ProductResponse(
                p.getId(), p.getName(), p.getDescription(), p.getPrice(), p.getStockQty(), p.getSku(),
                p.getBrand() != null ? p.getBrand().getName() : null,
                p.getCategory() != null ? p.getCategory().getName() : null,
                p.getSupplier() != null ? p.getSupplier().getName() : null,
                p.getImageUrl(), p.getCreatedAt()
        );
    }
}
