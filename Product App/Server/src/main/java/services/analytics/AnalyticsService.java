package services.analytics;

import model.dto.analytics.AnalyticsSummaryDto;
import model.Product;

public interface AnalyticsService {
    void trackProductView(Product product);
    AnalyticsSummaryDto getDashboardSummary();
}