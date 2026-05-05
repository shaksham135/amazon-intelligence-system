package com.productintelligence.controller;

import com.productintelligence.model.AnalysisRequest;
import com.productintelligence.model.ApiResponse;
import com.productintelligence.model.AnalysisResponse;
import com.productintelligence.service.IntelligenceService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/intelligence")
@CrossOrigin(origins = "*")
public class IntelligenceController {

    private final IntelligenceService intelligenceService;

    public IntelligenceController(IntelligenceService intelligenceService) {
        this.intelligenceService = intelligenceService;
    }

    @PostMapping("/analyze")
    public ResponseEntity<?> analyzeProduct(@RequestBody AnalysisRequest request) {
        if (request.userId() == null) {
            return ResponseEntity.badRequest().body(java.util.Map.of("error", "userId is required"));
        }
        return ResponseEntity.ok(intelligenceService.analyze(request.url(), request.forceRefresh(), request.userId()));
    }

    @GetMapping("/history")
    public ResponseEntity<?> getHistory(@RequestParam Long userId) {
        return ResponseEntity.ok(intelligenceService.getHistory(userId));
    }

    @GetMapping("/report/{id}")
    public ResponseEntity<?> getReport(@PathVariable Long id) {
        ApiResponse<AnalysisResponse> report = intelligenceService.getReportById(id);
        if (report == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(report);
    }

    @DeleteMapping("/history/{id}")
    public ResponseEntity<?> deleteReport(@PathVariable Long id) {
        intelligenceService.deleteReport(id);
        return ResponseEntity.ok(java.util.Map.of("message", "Deleted successfully"));
    }
}
