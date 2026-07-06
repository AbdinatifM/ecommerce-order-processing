package com.engine.ecommerce_backend.domain.product;


import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
@Table(name = "products")
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;

    private String productName;
    private double price;
    private int quantity;
    private String imageUrl;

    public Product() {}

    public void deductQuantity(int amount) {
        if (amount > 0) {
            quantity = Math.max(0, quantity - amount);
        }
    }
}
