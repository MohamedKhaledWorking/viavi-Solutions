package model.analytics;

import io.quarkus.mongodb.panache.PanacheMongoEntityBase;
import io.quarkus.mongodb.panache.common.MongoEntity;
import org.bson.codecs.pojo.annotations.BsonId;

import java.time.Instant;

@MongoEntity(collection = "analytics_events")
public class AnalyticsEvent extends PanacheMongoEntityBase {

    @BsonId
    public String id;

    public String eventType;

    public String productId;
    public String productName;

    public String categoryId;
    public String categoryName;

    public Instant timestamp;
}