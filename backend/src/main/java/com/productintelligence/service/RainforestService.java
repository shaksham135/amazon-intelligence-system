package com.productintelligence.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class RainforestService {

    @Value("${rainforest.api.key:}")
    private String apiKey;

    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();

    public ProductScrapeResult getProductDetails(String amazonUrl) {
        if (apiKey == null || apiKey.trim().isEmpty() || apiKey.equals("YOUR_RAINFOREST_API_KEY_HERE")) {
            System.err.println("Rainforest API Key not set, skipping scrape...");
            return null;
        }

        try {
            System.out.println("Calling Rainforest API for real product data...");
            
            // Robust ASIN extraction
            String asin = extractAsin(amazonUrl);
            String queryParam = "&url=" + amazonUrl;
            
            if (asin != null) {
                String domain = "amazon.in"; // Default to India if possible
                if (amazonUrl.contains("amazon.com")) domain = "amazon.com";
                else if (amazonUrl.contains("amazon.co.uk")) domain = "amazon.co.uk";
                else if (amazonUrl.contains("amazon.ca")) domain = "amazon.ca";
                
                queryParam = "&amazon_domain=" + domain + "&asin=" + asin;
                System.out.println("Extracted ASIN: " + asin + " on domain: " + domain);
            }
            
            String url = "https://api.rainforestapi.com/request?api_key=" + apiKey + "&type=product" + queryParam;
            
            ResponseEntity<String> response = restTemplate.getForEntity(url, String.class);
            JsonNode root = objectMapper.readTree(response.getBody());
            JsonNode product = root.path("product");
            
            if (product.isMissingNode()) {
                System.err.println("Rainforest API returned no product data.");
                return null;
            }

            String title = product.path("title").asText("Amazon Product");
            
            double price = 0.0;
            String currency = "INR";
            if (product.has("buybox_winner") && product.path("buybox_winner").has("price")) {
                price = product.path("buybox_winner").path("price").path("value").asDouble(0.0);
                currency = product.path("buybox_winner").path("price").path("currency").asText("INR");
            } else if (product.has("price")) {
                price = product.path("price").path("value").asDouble(0.0);
                currency = product.path("price").path("currency").asText("INR");
            }
            
            int ratingsTotal = product.path("ratings_total").asInt(0);

            return new ProductScrapeResult(title, price, ratingsTotal, currency);
        } catch (Exception e) {
            System.err.println("Rainforest scrape failed: " + e.getMessage());
            return null;
        }
    }

    private String extractAsin(String url) {
        if (url == null) return null;
        try {
            java.util.regex.Pattern pattern = java.util.regex.Pattern.compile("/(?:dp|gp/product|product)/([A-Z0-9]{10})");
            java.util.regex.Matcher matcher = pattern.matcher(url);
            if (matcher.find()) return matcher.group(1);
        } catch (Exception e) {}
        return null;
    }

    public record ProductScrapeResult(String title, double price, int ratingsTotal, String currency) {}
}
