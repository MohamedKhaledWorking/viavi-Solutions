package services.product;

import io.quarkus.redis.datasource.RedisDataSource;
import io.quarkus.redis.datasource.sortedset.ScoredValue;
import io.quarkus.redis.datasource.sortedset.SortedSetCommands;
import io.quarkus.redis.datasource.sortedset.ZRangeArgs;
import jakarta.enterprise.context.ApplicationScoped;

import java.util.List;

@ApplicationScoped
public class MostViewedServiceImpl implements MostViewedService {

    private static final String KEY = "most_viewed";
    private final SortedSetCommands<String, String> sortedSetCommands;

    public MostViewedServiceImpl(RedisDataSource redisDataSource) {
        this.sortedSetCommands = redisDataSource.sortedSet(String.class);
    }

    @Override
    public void incrementByProductName(String productName) {
        sortedSetCommands.zincrby(KEY, 1.0, productName);
    }

    @Override
    public List<String> getTopProductNames(int limit) {
        List<ScoredValue<String>> scored =
                sortedSetCommands.zrangeWithScores(KEY, 0, limit - 1, new ZRangeArgs().rev());

        return scored.stream()
                .map(ScoredValue::value)
                .toList();
    }

    @Override
public void clearMostViewed() {
    sortedSetCommands.getDataSource().key().del(KEY);
}
}