package model.dto;

import java.math.BigDecimal;
import java.util.UUID;

public class ProductQueryParams {
    public String q;
    public UUID categoryId;
    public BigDecimal minPrice;
    public BigDecimal maxPrice;
    public String sort = "newest";
    public int page = 1;
    public int size = 12;
}