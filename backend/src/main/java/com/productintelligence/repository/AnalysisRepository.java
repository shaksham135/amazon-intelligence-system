package com.productintelligence.repository;

import com.productintelligence.entity.AnalysisEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AnalysisRepository extends JpaRepository<AnalysisEntity, Long> {
    Optional<AnalysisEntity> findByProductUrlAndUserId(String productUrl, Long userId);
    List<AnalysisEntity> findByUserIdOrderByCreatedAtDesc(Long userId);
}
