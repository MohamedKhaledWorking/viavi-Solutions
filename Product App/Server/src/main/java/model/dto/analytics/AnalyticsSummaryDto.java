package model.dto.analytics;

import java.util.List;

public class AnalyticsSummaryDto {
    public long totalViews;
    public List<DailyViewsDto> viewsOverTime;
    public List<TopProductDto> topViewedProducts;
    public List<CategoryViewsDto> categoryDistribution;
}