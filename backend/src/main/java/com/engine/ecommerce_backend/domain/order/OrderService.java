package com.engine.ecommerce_backend.domain.order;

import com.engine.ecommerce_backend.domain.order.dto.CheckoutResponse;
import com.engine.ecommerce_backend.domain.order.dto.Item;
import com.engine.ecommerce_backend.domain.order.dto.PostItems;
import com.engine.ecommerce_backend.domain.payment.PaymentProcessorResult;
import com.engine.ecommerce_backend.domain.payment.PaymentService;
import com.engine.ecommerce_backend.domain.product.Product;
import com.engine.ecommerce_backend.domain.product.ProductRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Objects;
import java.util.Optional;

@Service
public class OrderService {
    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final PaymentService paymentService;

    public OrderService(OrderRepository orderRepository, ProductRepository productRepository, PaymentService paymentService) {
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
        this.paymentService = paymentService;
    }

    public CheckoutResponse checkOut(PostItems postItems) {
        String paymentMethod = postItems.paymentMethod();
        List<Item> items = postItems.items();
        List<OrderItem> orderItems = convertToOrderItems(items);

        BigDecimal totalAmount = BigDecimal.valueOf(calculateTotal(orderItems));

        Order newOrder = new Order();
        newOrder.setGuestName("Bruce Wayne");
        newOrder.setGuestEmail("bruce.wayne@example.com");
        newOrder.setDeliveryAddress("Wayne Manor, 1007 Mountain Drive, Gotham City");
        newOrder.setGuestPhone("212-555-2368");
        for (OrderItem item : orderItems) {
            newOrder.addItem(item);
        }
        newOrder.setStatus(OrderStatus.PENDING);
        newOrder.setTotalAmount(totalAmount.doubleValue());

        newOrder = orderRepository.save(newOrder);

        PaymentProcessorResult result = paymentService.process(paymentMethod, totalAmount, newOrder.getId());

        return new CheckoutResponse(newOrder.getId(), paymentMethod, totalAmount.doubleValue(), result.gatewayToken());
    }


    private List<OrderItem> convertToOrderItems(List<Item> items) {
        return items.stream()
                .map(item -> {
                    Product product = productRepository.findByProductName(item.productName());
                    if (product == null) return null;
                    OrderItem orderItem = new OrderItem();
                    orderItem.setProductItemId(product.getId());
                    orderItem.setProductItemName(product.getProductName());
                    orderItem.setQuantity(item.quantity());
                    orderItem.setPriceAtPurchase(product.getPrice());
                    return orderItem;
                })
                .filter(Objects::nonNull)
                .toList();
    }

    private double calculateTotal(List<OrderItem> items) {
        return items.stream()
                .map( item -> item.getPriceAtPurchase() * item.getQuantity())
                .reduce(0.0, Double::sum);
    }

    public void updateStatus(String orderId, String status) {
        Order order = orderRepository.findById(Long.valueOf(orderId))
                .orElseThrow(() -> new EntityNotFoundException("Order not found with ID: " + orderId));

        switch (status) {
            case "PAID":
                order.setStatus(OrderStatus.PAID);
                orderRepository.save(order);
                break;
            case "FAILED":
                order.setStatus(OrderStatus.FAILED);
                orderRepository.save(order);
                break;
        }
    }
}
