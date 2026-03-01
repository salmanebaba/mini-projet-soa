package com.myheart.billing_service.repository;

import com.myheart.billing_service.model.Invoice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface InvoiceRepository extends JpaRepository<Invoice, Long> {
    List<Invoice> findByPatientId(Long patientId);
    List<Invoice> findByStatus(String status);
    List<Invoice> findByPatientIdAndStatus(Long patientId, String status);
}
