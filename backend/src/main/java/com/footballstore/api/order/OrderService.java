package com.footballstore.api.order;

import com.footballstore.api.auth.ApiUser;
import com.footballstore.api.auth.ApiUserRepository;
import com.footballstore.api.catalog.ApiProduct;
import com.footballstore.api.catalog.ProductService;
import com.footballstore.api.common.BadRequestException;
import com.footballstore.api.common.ResourceNotFoundException;
import java.math.BigDecimal;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class OrderService {

    private static final BigDecimal FREE_SHIPPING_THRESHOLD = new BigDecimal("50.00");
    private static final BigDecimal STANDARD_SHIPPING = new BigDecimal("5.00");

    private final ApiOrderRepository orderRepository;
    private final ApiUserRepository userRepository;
    private final ProductService productService;

    public OrderService(
            ApiOrderRepository orderRepository,
            ApiUserRepository userRepository,
            ProductService productService) {
        this.orderRepository = orderRepository;
        this.userRepository = userRepository;
        this.productService = productService;
    }

    @Transactional
    public OrderResponse create(String userId, CreateOrderRequest request) {
        ApiUser user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        ApiOrder order = ApiOrder.create(user, request.shippingAddress());
        BigDecimal subtotal = BigDecimal.ZERO;

        for (OrderLineRequest line : request.items()) {
            ApiProduct product = productService.findEntityById(line.productId());
            if (!product.getSizes().contains(line.size())) {
                throw new BadRequestException("The selected size is unavailable for " + product.getName());
            }
            product.reserve(line.quantity());
            order.addItem(ApiOrderItem.create(product, line.size(), line.quantity()));
            subtotal = subtotal.add(product.getPrice().multiply(BigDecimal.valueOf(line.quantity())));
        }

        BigDecimal shipping = subtotal.compareTo(FREE_SHIPPING_THRESHOLD) >= 0 ? BigDecimal.ZERO : STANDARD_SHIPPING;
        order.setTotals(subtotal, shipping);
        return OrderResponse.from(orderRepository.save(order));
    }

    @Transactional(readOnly = true)
    public List<OrderResponse> listForUser(String userId) {
        return orderRepository.findByUserIdOrderByCreatedAtDesc(userId)
                .stream()
                .map(OrderResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<OrderResponse> listAll() {
        return orderRepository.findAll().stream().map(OrderResponse::from).toList();
    }

    @Transactional
    public OrderResponse updateStatus(String id, UpdateOrderStatusRequest request) {
        ApiOrder order = orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found"));
        order.updateStatus(request.status());
        return OrderResponse.from(order);
    }
}
