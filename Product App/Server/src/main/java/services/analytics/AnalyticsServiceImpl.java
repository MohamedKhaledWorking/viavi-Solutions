package services.analytics;

import com.mongodb.client.MongoClient;
import com.mongodb.client.MongoCollection;
import com.mongodb.client.MongoDatabase;
import com.mongodb.client.model.Accumulators;
import com.mongodb.client.model.Aggregates;
import com.mongodb.client.model.Filters;
// import io.quarkus.mongodb.panache.PanacheMongoEntityBase;
import jakarta.enterprise.context.ApplicationScoped;
import model.Product;
import model.analytics.AnalyticsEvent;
import model.dto.analytics.AnalyticsSummaryDto;
import model.dto.analytics.CategoryViewsDto;
import model.dto.analytics.DailyViewsDto;
import model.dto.analytics.TopProductDto;
import org.bson.Document;

import java.time.Instant;
// import java.time.ZoneOffset;
// import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@ApplicationScoped
public class AnalyticsServiceImpl implements AnalyticsService {

    private final MongoClient mongoClient;

    public AnalyticsServiceImpl(MongoClient mongoClient) {
        this.mongoClient = mongoClient;
    }

    @Override
    public AnalyticsSummaryDto getDashboardSummary() {
        MongoDatabase db = mongoClient.getDatabase("product_analytics");
        MongoCollection<Document> collection = db.getCollection("analytics_events");

        AnalyticsSummaryDto dto = new AnalyticsSummaryDto();

        dto.totalViews = collection.countDocuments(Filters.eq("eventType", "VIEW_PRODUCT"));
        dto.topViewedProducts = getTopViewedProducts(collection);
        dto.categoryDistribution = getCategoryDistribution(collection);
        dto.viewsOverTime = getViewsOverTime(collection);

        return dto;
    }

    private List<TopProductDto> getTopViewedProducts(MongoCollection<Document> collection) {
        List<TopProductDto> result = new ArrayList<>();

        List<Document> docs = collection.aggregate(List.of(
                Aggregates.match(Filters.eq("eventType", "VIEW_PRODUCT")),
                Aggregates.group(
                        new Document("productId", "$productId").append("productName", "$productName"),
                        Accumulators.sum("views", 1)
                ),
                Aggregates.sort(new Document("views", -1)),
                Aggregates.limit(8)
        )).into(new ArrayList<>());

        for (Document doc : docs) {
            Document id = (Document) doc.get("_id");
            result.add(new TopProductDto(
                    String.valueOf(id.get("productId")),
                    String.valueOf(id.get("productName")),
                    ((Number) doc.get("views")).longValue()
            ));
        }

        return result;
    }

    private List<CategoryViewsDto> getCategoryDistribution(MongoCollection<Document> collection) {
        List<CategoryViewsDto> result = new ArrayList<>();

        List<Document> docs = collection.aggregate(List.of(
                Aggregates.match(Filters.eq("eventType", "VIEW_PRODUCT")),
                Aggregates.group("$categoryName", Accumulators.sum("views", 1)),
                Aggregates.sort(new Document("views", -1))
        )).into(new ArrayList<>());

        for (Document doc : docs) {
            result.add(new CategoryViewsDto(
                    String.valueOf(doc.get("_id")),
                    ((Number) doc.get("views")).longValue()
            ));
        }

        return result;
    }

    private List<DailyViewsDto> getViewsOverTime(MongoCollection<Document> collection) {
        List<DailyViewsDto> result = new ArrayList<>();

        List<Document> docs = collection.aggregate(List.of(
                Aggregates.match(Filters.eq("eventType", "VIEW_PRODUCT")),
                Aggregates.group(
                        new Document("$dateToString",
                                new Document("format", "%Y-%m-%d").append("date", "$timestamp")),
                        Accumulators.sum("views", 1)
                ),
                Aggregates.sort(new Document("_id", 1))
        )).into(new ArrayList<>());

        for (Document doc : docs) {
            result.add(new DailyViewsDto(
                    String.valueOf(doc.get("_id")),
                    ((Number) doc.get("views")).longValue()
            ));
        }

        return result;
    }


    @Override
public void trackProductView(Product product) {
    AnalyticsEvent event = new AnalyticsEvent();
    event.id = UUID.randomUUID().toString();
    event.eventType = "VIEW_PRODUCT";
    event.productId = product.id.toString();
    event.productName = product.name;
    event.categoryId = product.category.id.toString();
    event.categoryName = product.category.name;
    event.timestamp = Instant.now();

    event.persist();

    System.out.println("Mongo analytics saved for product: " + product.name);
}
}