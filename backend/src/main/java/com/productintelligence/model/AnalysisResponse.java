package com.productintelligence.model;

import java.util.List;

public record AnalysisResponse(
    ProductDetails product,
    Integer insightScore,
    List<String> risks,
    List<String> seoKeywords,
    SentimentData sentiment,
    ReviewInsights reviews,
    List<Competitor> competitors,
    MarketSize marketSize,
    Strategy strategy
) {
    public record SentimentData(int positive, int neutral, int negative) {}
}
