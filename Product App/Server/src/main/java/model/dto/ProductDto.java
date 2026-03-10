package model.dto;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;
import java.util.Map;
import java.util.UUID;

public class ProductDto {
    public UUID id;
    public String name;
    public BigDecimal price;
    public BigDecimal oldPrice;
    public String currency;
    public List<String> images;

    public UUID categoryId;
    public String categoryName;

    public String brand;
    public BigDecimal rating;
    public int reviewsCount;
    public int stock;
    public String sku;
    public List<String> tags;

    public int views;
    public int purchases;

    public Instant createdAt;
    public String description;
    public Map<String, String> specs;
}