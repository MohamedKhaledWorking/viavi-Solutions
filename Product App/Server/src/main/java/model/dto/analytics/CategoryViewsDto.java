package model.dto.analytics;

public class CategoryViewsDto {
    public String categoryName;
    public long views;

    public CategoryViewsDto() {}

    public CategoryViewsDto(String categoryName, long views) {
        this.categoryName = categoryName;
        this.views = views;
    }
}