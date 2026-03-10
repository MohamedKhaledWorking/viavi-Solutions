package model.dto.analytics;

public class TopProductDto {
    public String productId;
    public String productName;
    public long views;

    public TopProductDto() {}

    public TopProductDto(String productId, String productName, long views) {
        this.productId = productId;
        this.productName = productName;
        this.views = views;
    }
}