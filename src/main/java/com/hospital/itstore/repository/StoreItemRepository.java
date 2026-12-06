package com.hospital.itstore.repository;

import com.hospital.itstore.model.StoreItem;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface StoreItemRepository extends MongoRepository<StoreItem, String> {
    List<StoreItem> findByStatus(String status);
    Optional<StoreItem> findBySerialNumber(String serialNumber);

    // Daily Reports ke liye
    List<StoreItem> findByReceiveDate(LocalDate date);
    List<StoreItem> findByIssueDate(LocalDate date);

    // Date Range Reports ke liye (MongoDB Inclusive Query)
    @Query("{ 'receiveDate': { $gte: ?0, $lte: ?1 } }")
    List<StoreItem> findReceivedBetween(LocalDate startDate, LocalDate endDate);

    @Query("{ 'status': ?0, 'issueDate': { $gte: ?1, $lte: ?2 } }")
    List<StoreItem> findIssuedBetween(String status, LocalDate startDate, LocalDate endDate);
}