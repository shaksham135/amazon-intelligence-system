package com.productintelligence.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.productintelligence.entity.AnalysisEntity;
import com.productintelligence.model.*;
import com.productintelligence.repository.AnalysisRepository;
import org.springframework.stereotype.Service;

import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Optional;

@Service
public class IntelligenceService {

    private final AnalysisRepository analysisRepository;
    private final ObjectMapper objectMapper;
    private final AiService aiService;
    private final RainforestService rainforestService;

    public IntelligenceService(AnalysisRepository analysisRepository, ObjectMapper objectMapper, AiService aiService, RainforestService rainforestService) {
        this.analysisRepository = analysisRepository;
        this.objectMapper = objectMapper;
        this.aiService = aiService;
        this.rainforestService = rainforestService;
    }

    public ApiResponse<AnalysisResponse> analyze(String originalUrl, boolean forceRefresh, Long userId) {
        // Basic URL validation
        if (originalUrl == null || originalUrl.trim().isEmpty()) {
            return new ApiResponse<>(null, false, null);
        }

        String asin = extractAsin(originalUrl);
        String urlKey = (asin != null) ? asin : originalUrl.length() > 250 ? originalUrl.substring(0, 250) : originalUrl;

        if (!forceRefresh) {
            Optional<AnalysisEntity> cachedOpt = analysisRepository.findByProductUrlAndUserId(urlKey, userId);
            if (cachedOpt.isPresent()) {
                AnalysisEntity cached = cachedOpt.get();
                try {
                    AnalysisResponse parsedResponse = objectMapper.readValue(cached.getAnalysisJson(), AnalysisResponse.class);
                    return new ApiResponse<>(parsedResponse, true, cached.getCreatedAt().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
                } catch (Exception e) {
                    System.err.println("Failed to parse cached JSON, falling back to live generation: " + e.getMessage());
                }
            }
        }

        // Generate new data (via Live AI)
        AnalysisResponse newData = null;
        try {
            System.out.println("Calling Groq AI for live generation...");
            newData = generateLiveAiData(originalUrl);
            
            // Enforce the strict Market Size formula (Price * Reviews * 0.3)
            double calculatedRevenue = newData.product().price() * newData.product().totalReviews() * 0.3;
            MarketSize strictMarketSize = new MarketSize(calculatedRevenue, "High");
            
            newData = new AnalysisResponse(
                newData.product(),
                newData.insightScore() != null ? newData.insightScore() : 85,
                newData.risks() != null ? newData.risks() : java.util.List.of(),
                newData.seoKeywords() != null ? newData.seoKeywords() : java.util.List.of(),
                newData.sentiment() != null ? newData.sentiment() : new AnalysisResponse.SentimentData(70, 20, 10),
                newData.reviews(),
                newData.competitors(),
                strictMarketSize,
                newData.strategy()
            );
            
        } catch (Exception e) {
            System.err.println("AI Generation failed, falling back to mock data: " + e.getMessage());
            newData = getMockData();
        }

        // Save to DB
        String jsonString = "";
        try {
            jsonString = objectMapper.writeValueAsString(newData);
        } catch (Exception e) {
            System.err.println("Serialization failed: " + e.getMessage());
        }

        Optional<AnalysisEntity> existingOpt = analysisRepository.findByProductUrlAndUserId(urlKey, userId);
        AnalysisEntity entity;
        if (existingOpt.isPresent()) {
            entity = existingOpt.get();
            entity.setProductName(newData.product().name());
            entity.setAnalysisJson(jsonString);
        } else {
            entity = new AnalysisEntity();
            entity.setProductUrl(urlKey);
            entity.setUserId(userId);
            entity.setProductName(newData.product().name());
            entity.setAnalysisJson(jsonString);
        }
        
        AnalysisEntity savedEntity = analysisRepository.save(entity);
        String createdAtIso = savedEntity.getCreatedAt().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME);

        return new ApiResponse<>(newData, false, createdAtIso);
    }

    private AnalysisResponse generateLiveAiData(String url) throws Exception {
        String productName = extractProductName(url);
        double realPrice = 0.0;
        int realReviews = 0;
        
        // Fetch REAL data from Rainforest API
        RainforestService.ProductScrapeResult scrapeResult = rainforestService.getProductDetails(url);
        if (scrapeResult != null) {
            productName = scrapeResult.title();
            realPrice = scrapeResult.price();
            realReviews = scrapeResult.ratingsTotal();
            
            // Convert to INR if the source is not in Indian Rupees
            if ("USD".equalsIgnoreCase(scrapeResult.currency())) {
                realPrice *= 83.5; // Current USD to INR
            } else if ("GBP".equalsIgnoreCase(scrapeResult.currency())) {
                realPrice *= 105.0;
            } else if ("EUR".equalsIgnoreCase(scrapeResult.currency())) {
                realPrice *= 90.0;
            }
            
            realPrice = Math.round(realPrice); // Use whole numbers for cleaner AI input
            System.out.println("Scraped Data (Converted to INR): " + productName + " | ₹" + realPrice + " | Reviews: " + realReviews);
        }

        String priceInstructions = realPrice > 0 ? "The real price is exactly ₹" + realPrice + " and the review count is exactly " + realReviews + ". YOU MUST use these EXACT numbers in your JSON output. Do NOT guess or hallucinate any other price." : "The 'price' MUST be the estimated real-world price in Indian Rupees (INR) for this specific product based on its name.";

        String prompt = "You are a world-class Amazon product strategist and market analyst. I am providing you with an Amazon product link and its real-time market data.\n" +
            "Product/URL: " + url + "\n" +
            "Product Name: " + productName + "\n" +
            "CRITICAL INSTRUCTION: " + priceInstructions + " Competitors must also be priced in INR.\n\n" +
            "YOUR TASK:\n" +
            "Generate a highly detailed, professional-grade market intelligence report. Avoid generic statements. For every recommendation or observation, explain the 'WHY' and the 'HOW'.\n" +
            "1. 'reviews': Identify 4 customer needs and 4 pain points. Each must be a full, insightful sentence.\n" +
            "2. 'strategy': Provide 3 detailed recommendations for each category. Each recommendation MUST be at least 2-3 sentences long with specific technical or marketing advice.\n" +
            "3. 'competitors': Provide 3 direct competitors. For each, describe their specific features, pricing strategy, and exactly how they are currently beating or losing to the target product.\n" +
            "Return a raw JSON object with EXACTLY this structure:\n" +
            "{\n" +
            "  \"product\": { \"name\": \"Detailed Product Name\", \"price\": 0.0, \"totalReviews\": 0 },\n" +
            "  \"insightScore\": 0,\n" +
            "  \"sentiment\": { \"positive\": 0, \"neutral\": 0, \"negative\": 0 },\n" +
            "  \"risks\": [\"Detailed Risk 1\", \"Detailed Risk 2\", \"Detailed Risk 3\"],\n" +
            "  \"seoKeywords\": [\"Keyword 1\", \"Keyword 2\", \"Keyword 3\", \"Keyword 4\", \"Keyword 5\"],\n" +
            "  \"reviews\": { \n" +
            "     \"topNeeds\": [\"Detailed need 1...\", \"Detailed need 2...\", \"Detailed need 3...\", \"Detailed need 4...\"], \n" +
            "     \"painPoints\": [\"Detailed pain 1...\", \"Detailed pain 2...\", \"Detailed pain 3...\", \"Detailed pain 4...\"], \n" +
            "     \"quotes\": [\"Customer quote 1\", \"Customer quote 2\", \"Customer quote 3\"]\n" +
            "  },\n" +
            "  \"competitors\": [\n" +
            "    { \"name\": \"Competitor 1\", \"price\": 0.0, \"rating\": 0.0, \"differences\": \"Deep comparison of features, shipping speed, and brand value...\" },\n" +
            "    { \"name\": \"Competitor 2\", \"price\": 0.0, \"rating\": 0.0, \"differences\": \"Analysis of their marketing angle and build quality vs target...\" },\n" +
            "    { \"name\": \"Competitor 3\", \"price\": 0.0, \"rating\": 0.0, \"differences\": \"Evaluation of their price-to-performance ratio...\" }\n" +
            "  ],\n" +
            "  \"marketSize\": { \"estimatedMonthlyRevenue\": 0.0, \"confidenceLevel\": \"High\" },\n" +
            "  \"strategy\": { \n" +
            "     \"productImprovements\": [\"Multi-sentence product upgrade advice 1...\", \"Multi-sentence product upgrade advice 2...\", \"Multi-sentence product upgrade advice 3...\"], \n" +
            "     \"listingImprovements\": [\"Detailed SEO/Copywriting strategy 1...\", \"Detailed SEO/Copywriting strategy 2...\", \"Detailed SEO/Copywriting strategy 3...\"], \n" +
            "     \"marketingSuggestions\": [\"Advanced marketing/ads strategy 1...\", \"Advanced marketing/ads strategy 2...\", \"Advanced marketing/ads strategy 3...\"]\n" +
            "  }\n" +
            "}";

        String jsonResponse = aiService.callGroq(prompt);
        String cleanedJson = extractJson(jsonResponse);
        try {
            return objectMapper.readValue(cleanedJson, AnalysisResponse.class);
        } catch (Exception e) {
            System.err.println("JSON Parsing failed. Raw response was: " + jsonResponse);
            throw e;
        }
    }

    private String extractJson(String text) {
        int start = text.indexOf("{");
        int end = text.lastIndexOf("}");
        if (start != -1 && end != -1 && end > start) {
            return text.substring(start, end + 1);
        }
        return text;
    }
    
    private String extractAsin(String url) {
        if (url == null) return null;
        try {
            java.util.regex.Pattern pattern = java.util.regex.Pattern.compile("/(?:dp|gp/product)/([A-Z0-9]{10})");
            java.util.regex.Matcher matcher = pattern.matcher(url);
            if (matcher.find()) return matcher.group(1);
        } catch (Exception e) {}
        return null;
    }

    private String extractProductName(String url) {
        try {
            String[] parts = url.split("/");
            for (String part : parts) {
                if (part.contains("-") && part.length() > 10) {
                    // E.g., amazon.com/Sony-Noise-Cancelling-Headphones/dp/...
                    return part.replace("-", " ");
                }
            }
            return "Amazon Product";
        } catch (Exception e) {
            return "Amazon Product";
        }
    }

    private AnalysisResponse getMockData() {
        ProductDetails product = new ProductDetails("Analysis Failed - Demo Mode", 0.0, 0);
        ReviewInsights reviews = new ReviewInsights(
            List.of("Lumbar support", "Breathable material"),
            List.of("Armrests are flimsy", "Wheels scratch hardwood floors"),
            List.of("Saved my back during WFH!", "Good chair, but had to buy new rollerblade wheels.")
        );
        List<Competitor> competitors = List.of(
            new Competitor("Herman Miller Aeron", 1200.00, 4.8, "Premium build, much more expensive"),
            new Competitor("Steelcase Leap", 900.00, 4.7, "Better adjustability")
        );
        MarketSize market = new MarketSize(199.99 * 4500 * 0.3, "High");
        Strategy strategy = new Strategy(
            List.of("Include hardwood-safe wheels", "Reinforce armrest joints"),
            List.of("Highlight 'Safe for Hardwood' in bullet 2", "Add a video showing lumbar adjustability"),
            List.of("Target WFH professionals on LinkedIn", "Bundle with a desk mat for higher AOV")
        );
        return new AnalysisResponse(product, 80, List.of("High Competition", "Seasonal demand"), List.of("Office chair", "Ergonomic chair", "Lumbar support chair"), new AnalysisResponse.SentimentData(65, 25, 10), reviews, competitors, market, strategy);
    }

    public java.util.List<java.util.Map<String, Object>> getHistory(Long userId) {
        java.util.List<AnalysisEntity> history = analysisRepository.findByUserIdOrderByCreatedAtDesc(userId);
        java.util.List<java.util.Map<String, Object>> result = new java.util.ArrayList<>();
        for (AnalysisEntity entity : history) {
            result.add(java.util.Map.of(
                "id", entity.getId(),
                "productUrl", entity.getProductUrl(),
                "productName", entity.getProductName(),
                "createdAt", entity.getCreatedAt()
            ));
        }
        return result;
    }

    public ApiResponse<AnalysisResponse> getReportById(Long id) {
        Optional<AnalysisEntity> entityOpt = analysisRepository.findById(id);
        if (entityOpt.isEmpty()) return null;
        AnalysisEntity entity = entityOpt.get();
        try {
            AnalysisResponse parsedResponse = objectMapper.readValue(entity.getAnalysisJson(), AnalysisResponse.class);
            return new ApiResponse<>(parsedResponse, true, entity.getCreatedAt().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
        } catch (Exception e) {
            return null;
        }
    }

    public void deleteReport(Long id) {
        analysisRepository.deleteById(id);
    }
}
