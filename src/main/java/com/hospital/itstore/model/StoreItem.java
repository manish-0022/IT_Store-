package com.hospital.itstore.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Document(collection = "store_items")
public class StoreItem {

 @Id
 private String id;

 @Indexed(unique = true)
 private String serialNumber;

 private String itemName;
 private String modelNumber;
 private String sourceStore; // Central Store ya General Store
 private String vendorName;
 private LocalDate receiveDate;
 private String remarks;

 // Kis employee ne receive kiya (Automatic)
 private String receivedByName;
 private String receivedByEmpId;

 // Status: "IN_STOCK" ya "ISSUED"
 private String status = "IN_STOCK";

 // Issue karne ki details
 private String issuedToDepartment;
 private LocalDate issueDate;
 private String issueRemarks;

 // Kis employee ne issue kiya (Automatic)
 private String issuedByName;
 private String issuedByEmpId;

 // System entry date & time (Audit ke liye)
 private LocalDateTime receiveEntryDate;
 private LocalDateTime issueEntryDate;

 // Getters and Setters
 public String getId() { return id; }
 public void setId(String id) { this.id = id; }

 public String getSerialNumber() { return serialNumber; }
 public void setSerialNumber(String serialNumber) { this.serialNumber = serialNumber; }

 public String getItemName() { return itemName; }
 public void setItemName(String itemName) { this.itemName = itemName; }

 public String getModelNumber() { return modelNumber; }
 public void setModelNumber(String modelNumber) { this.modelNumber = modelNumber; }

 public String getSourceStore() { return sourceStore; }
 public void setSourceStore(String sourceStore) { this.sourceStore = sourceStore; }

 public String getVendorName() { return vendorName; }
 public void setVendorName(String vendorName) { this.vendorName = vendorName; }

 public LocalDate getReceiveDate() { return receiveDate; }
 public void setReceiveDate(LocalDate receiveDate) { this.receiveDate = receiveDate; }

 public String getRemarks() { return remarks; }
 public void setRemarks(String remarks) { this.remarks = remarks; }

 public String getReceivedByName() { return receivedByName; }
 public void setReceivedByName(String receivedByName) { this.receivedByName = receivedByName; }

 public String getReceivedByEmpId() { return receivedByEmpId; }
 public void setReceivedByEmpId(String receivedByEmpId) { this.receivedByEmpId = receivedByEmpId; }

 public String getStatus() { return status; }
 public void setStatus(String status) { this.status = status; }

 public String getIssuedToDepartment() { return issuedToDepartment; }
 public void setIssuedToDepartment(String issuedToDepartment) { this.issuedToDepartment = issuedToDepartment; }

 public LocalDate getIssueDate() { return issueDate; }
 public void setIssueDate(LocalDate issueDate) { this.issueDate = issueDate; }

 public String getIssueRemarks() { return issueRemarks; }
 public void setIssueRemarks(String issueRemarks) { this.issueRemarks = issueRemarks; }

 public String getIssuedByName() { return issuedByName; }
 public void setIssuedByName(String issuedByName) { this.issuedByName = issuedByName; }

 public String getIssuedByEmpId() { return issuedByEmpId; }
 public void setIssuedByEmpId(String issuedByEmpId) { this.issuedByEmpId = issuedByEmpId; }

 public LocalDateTime getReceiveEntryDate() { return receiveEntryDate; }
 public void setReceiveEntryDate(LocalDateTime receiveEntryDate) { this.receiveEntryDate = receiveEntryDate; }

 public LocalDateTime getIssueEntryDate() { return issueEntryDate; }
 public void setIssueEntryDate(LocalDateTime issueEntryDate) { this.issueEntryDate = issueEntryDate; }
}