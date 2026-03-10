package services.product;

import model.dto.ProductDto;
import model.dto.ProductListResponse;
import model.dto.ProductQueryParams;

import java.util.List;
import java.util.UUID;

public interface ProductService {
    ProductListResponse list(ProductQueryParams params);
    ProductDto getById(UUID id);
    void incrementView(UUID id);
    void trackViewAnalytics(UUID id);
    List<ProductDto> getMostViewed(int limit);
    void clearMostViewed();
}