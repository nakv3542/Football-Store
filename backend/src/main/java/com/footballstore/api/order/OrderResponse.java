package com.footballstore.api.order;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

public record OrderResponse(
        String id,
        String status,
        BigDecimal subtotal,
        BigDecimal shipping,
        BigDecimal total,
        String currency,
        String address,
        String city,
        String country,
        String postalCode,
        String phone,
        Instant createdAt,
        List<OrderItemResponse> items) {

    static OrderResponse from(ApiOrder order) {
        return new OrderResponse(
                order.getId(),
                order.getStatus().name().toLowerCase(),
                order.getSubtotal(),
                order.getShipping(),
                order.getTotal(),
                order.getCurrency(),
                order.getAddress(),
                order.getCity(),
                order.getCountry(),
                order.getPostalCode(),
                order.getPhone(),
                order.getCreatedAt(),
                order.getItems().stream().map(OrderItemResponse::from).toList());
    }
}
