package com.takibutik.exception;

public class InsufficientStockException extends RuntimeException {
    public InsufficientStockException(String productName, int requested, int available) {
        super(String.format("Yetersiz stok: %s için %d adet istendi, mevcut stok: %d", productName, requested, available));
    }
}
