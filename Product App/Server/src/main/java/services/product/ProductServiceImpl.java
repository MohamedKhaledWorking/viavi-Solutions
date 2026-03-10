package services.product;

import io.quarkus.panache.common.Page;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.transaction.Transactional;
import jakarta.ws.rs.BadRequestException;
import jakarta.ws.rs.NotFoundException;
import model.Product;
import model.dto.ProductDto;
import model.dto.ProductListResponse;
import model.dto.ProductQueryParams;
import services.analytics.AnalyticsService;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@ApplicationScoped
public class ProductServiceImpl implements ProductService {

    private final MostViewedService mostViewedService;

  private final AnalyticsService analyticsService;

public ProductServiceImpl(MostViewedService mostViewedService, AnalyticsService analyticsService) {
    this.mostViewedService = mostViewedService;
    this.analyticsService = analyticsService;
}

    @Override
    public ProductListResponse list(ProductQueryParams params) {
        validateParams(params);

        StringBuilder query = new StringBuilder("1=1");
        List<Object> queryParams = new ArrayList<>();

        if (params.q != null && !params.q.isBlank()) {
            query.append(" and (lower(name) like ?").append(queryParams.size() + 1)
                 .append(" or lower(brand) like ?").append(queryParams.size() + 2)
                 .append(" or lower(sku) like ?").append(queryParams.size() + 3).append(")");
            String value = "%" + params.q.trim().toLowerCase() + "%";
            queryParams.add(value);
            queryParams.add(value);
            queryParams.add(value);
        }

        if (params.categoryId != null) {
            query.append(" and category.id = ?").append(queryParams.size() + 1);
            queryParams.add(params.categoryId);
        }

        if (params.minPrice != null) {
            query.append(" and price >= ?").append(queryParams.size() + 1);
            queryParams.add(params.minPrice);
        }

        if (params.maxPrice != null) {
            query.append(" and price <= ?").append(queryParams.size() + 1);
            queryParams.add(params.maxPrice);
        }

        String sort = resolveSort(params.sort);

        var panacheQuery = Product.find(query.toString() + " order by " + sort, queryParams.toArray());
        long total = panacheQuery.count();

        var products = panacheQuery
                .page(Page.of(params.page - 1, params.size))
                .list()
                .stream()
                .map(p -> toDto((Product) p))
                .collect(Collectors.toList());

        int totalPages = (int) Math.ceil((double) total / params.size);

        return new ProductListResponse(products, params.page, params.size, total, totalPages);
    }

    @Override
    public ProductDto getById(UUID id) {
        Product p = Product.findById(id);
        if (p == null) {
            throw new NotFoundException("Product not found");
        }
        return toDto(p);
    }

    @Override
    @Transactional
    public void incrementView(UUID id) {
        Product p = Product.findById(id);
        if (p == null) {
            throw new NotFoundException("Product not found");
        }

        p.views += 1;
        mostViewedService.incrementByProductName(p.name);
    }

    @Override
    public void trackViewAnalytics(UUID id) {
        Product p = Product.findById(id);
        if (p == null) {
            throw new NotFoundException("Product not found");
        }

        analyticsService.trackProductView(p);
    }

    @Override
    public List<ProductDto> getMostViewed(int limit) {
        List<String> names = mostViewedService.getTopProductNames(limit);
        System.out.println("Redis names = " + names);
    
        return names.stream()
                .map(name -> (Product) Product.find("name", name).firstResult())
                .filter(java.util.Objects::nonNull)
                .map(product -> toDto(product))
                .toList();
    }

    private void validateParams(ProductQueryParams params) {
        if (params.page < 1) {
            throw new BadRequestException("page must be >= 1");
        }
        if (params.size < 1 || params.size > 100) {
            throw new BadRequestException("size must be between 1 and 100");
        }
        if (params.minPrice != null && params.maxPrice != null && params.minPrice.compareTo(params.maxPrice) > 0) {
            throw new BadRequestException("minPrice cannot be greater than maxPrice");
        }
    }

    private String resolveSort(String sort) {
        if (sort == null || sort.isBlank()) return "createdAt desc";

        return switch (sort) {
            case "newest" -> "createdAt desc";
            case "price_asc" -> "price asc";
            case "price_desc" -> "price desc";
            case "most_viewed" -> "views desc";
            case "best_seller" -> "purchases desc";
            case "rating" -> "rating desc";
            default -> throw new BadRequestException("Invalid sort value");
        };
    }

    @Override
public void clearMostViewed() {
    mostViewedService.clearMostViewed();
}

    private ProductDto toDto(Product p) {
        ProductDto dto = new ProductDto();
        dto.id = p.id;
        dto.name = p.name;
        dto.price = p.price;
        dto.oldPrice = p.oldPrice;
        dto.currency = p.currency;
        dto.images = p.images;
        dto.categoryId = p.category.id;
        dto.categoryName = p.category.name;
        dto.brand = p.brand;
        dto.rating = p.rating;
        dto.reviewsCount = p.reviewsCount;
        dto.stock = p.stock;
        dto.sku = p.sku;
        dto.tags = p.tags;
        dto.views = p.views;
        dto.purchases = p.purchases;
        dto.createdAt = p.createdAt;
        dto.description = p.description;
        dto.specs = p.specs;
        return dto;
    }
}