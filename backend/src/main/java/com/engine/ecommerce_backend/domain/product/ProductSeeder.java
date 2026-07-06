package com.engine.ecommerce_backend.domain.product;


import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

@Component
@Order(1)
@RequiredArgsConstructor
public class ProductSeeder implements CommandLineRunner {
    private final ProductRepository productRepository;

    @Override
    public void run(String... args) throws Exception {
        seedProduct("Classic Cheeseburger", 8.99, 50, "http://localhost:8080/images/classic-cheeseburger.png");
        seedProduct("Chicken Caesar Salad", 10.49, 50, "http://localhost:8080/images/chicken-caesar-salad.png");
        seedProduct("Marghertia Pizza(12\")", 12.99, 50, "http://localhost:8080/images/marghertia-pizza.png");
        seedProduct("Spicy Chicken Wrap", 7.49, 50, "http://localhost:8080/images/spicy-chicken-wrap.png");
        seedProduct("French Fries (Large)", 3.99, 50, "http://localhost:8080/images/french-fries.png");
        seedProduct("Chocolate Milkshake", 5.49, 50, "http://localhost:8080/images/chocolate-milkshake.png");

    }


    private void seedProduct(String name, double price, int quantity, String imageUrl) {
        if (productRepository.findByProductName(name).isEmpty()) {
            Product product = new Product();

            product.setProductName(name);
            product.setPrice(price);
            product.setQuantity(quantity);
            product.setImageUrl(imageUrl);

            productRepository.save(product);
            System.out.println("We've seeded product: "  + name);
        }
    }
}
