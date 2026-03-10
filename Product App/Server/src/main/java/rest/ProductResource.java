package rest;

import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import model.dto.ProductDto;
import model.dto.ProductListResponse;
import model.dto.ProductQueryParams;
import services.product.ProductService;


import java.math.BigDecimal;
import java.util.UUID;

@Path("/api/products")
@Produces(MediaType.APPLICATION_JSON)
public class ProductResource {

    private final ProductService productService;

    public ProductResource(ProductService productService) {
        this.productService = productService;
    }

    @GET
    public ProductListResponse list(
            @QueryParam("q") String q,
            @QueryParam("categoryId") UUID categoryId,
            @QueryParam("minPrice") BigDecimal minPrice,
            @QueryParam("maxPrice") BigDecimal maxPrice,
            @DefaultValue("newest") @QueryParam("sort") String sort,
            @DefaultValue("1") @QueryParam("page") int page,
            @DefaultValue("12") @QueryParam("size") int size
    ) {
        ProductQueryParams params = new ProductQueryParams();
        params.q = q;
        params.categoryId = categoryId;
        params.minPrice = minPrice;
        params.maxPrice = maxPrice;
        params.sort = sort;
        params.page = page;
        params.size = size;

        return productService.list(params);
    }

    @GET
    @Path("/{id}")
    public ProductDto getById(@PathParam("id") UUID id) {
        return productService.getById(id);
    }

    @POST
    @Path("/{id}/view")
    public void incrementView(@PathParam("id") UUID id) {
        productService.incrementView(id);
        productService.trackViewAnalytics(id);
    }

    @GET
    @Path("/most-viewed")
    public java.util.List<ProductDto> getMostViewed(
            @DefaultValue("4") @QueryParam("limit") int limit
    ) {
        return productService.getMostViewed(limit);
    }

    @DELETE
@Path("/clear-most-viewed")
public void clearMostViewed() {
    productService.clearMostViewed();
}
}