package model.dto;

import java.util.List;

public class ProductListResponse {
    public List<ProductDto> items;
    public int page;
    public int size;
    public long total;
    public int totalPages;

    public ProductListResponse() {
    }

    public ProductListResponse(List<ProductDto> items, int page, int size, long total, int totalPages) {
        this.items = items;
        this.page = page;
        this.size = size;
        this.total = total;
        this.totalPages = totalPages;
    }
}