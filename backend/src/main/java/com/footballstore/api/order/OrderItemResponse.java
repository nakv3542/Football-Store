package com.footballstore.api.order;

import java.math.BigDecimal;

public record OrderItemResponse(
        String productId,
        String name,
        String size,
        int quantity,
        BigDecimal unitPrice,
        BigDecimal lineTotal) {

    static OrderItemResponse from(ApiOrderItem item) {
        return new OrderItemResponse(
                item.getProductId(),
                item.getProductName(),
                item.getSize(),
                item.getQuantity(),
                item.getUnitPrice(),
                item.getUnitPrice().multiply(BigDecimal.valueOf(item.getQuantity())));
    }
}
