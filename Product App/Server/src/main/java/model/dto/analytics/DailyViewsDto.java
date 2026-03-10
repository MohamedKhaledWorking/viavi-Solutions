package model.dto.analytics;

public class DailyViewsDto {
    public String date;
    public long views;

    public DailyViewsDto() {}

    public DailyViewsDto(String date, long views) {
        this.date = date;
        this.views = views;
    }
}