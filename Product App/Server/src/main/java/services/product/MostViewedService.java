package services.product;

import java.util.List;

public interface MostViewedService {
    void incrementByProductName(String productName);
    List<String> getTopProductNames(int limit);
    void clearMostViewed();
}