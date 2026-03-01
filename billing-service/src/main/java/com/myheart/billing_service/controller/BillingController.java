package com.myheart.billing_service.controller;

import com.myheart.billing_service.dto.InvoiceDTO;
import com.myheart.billing_service.dto.PaymentDTO;
import com.myheart.billing_service.service.BillingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/billing")
@RequiredArgsConstructor
@CrossOrigin(origins = "*", allowedHeaders = "*")
public class BillingController {
    
    private final BillingService billingService;
    
    // Invoice Endpoints
    @PostMapping("/invoices")
    public ResponseEntity<InvoiceDTO> createInvoice(@RequestBody InvoiceDTO invoiceDTO) {
        try {
            InvoiceDTO createdInvoice = billingService.createInvoice(invoiceDTO);
            return ResponseEntity.status(HttpStatus.CREATED).body(createdInvoice);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
    }
    
    @GetMapping("/invoices/{id}")
    public ResponseEntity<InvoiceDTO> getInvoiceById(@PathVariable Long id) {
        try {
            InvoiceDTO invoice = billingService.getInvoiceById(id);
            return ResponseEntity.ok(invoice);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }
    
    @GetMapping("/invoices/patient/{patientId}")
    public ResponseEntity<List<InvoiceDTO>> getInvoicesByPatientId(@PathVariable Long patientId) {
        List<InvoiceDTO> invoices = billingService.getInvoicesByPatientId(patientId);
        return ResponseEntity.ok(invoices);
    }
    
    @GetMapping("/invoices/status/{status}")
    public ResponseEntity<List<InvoiceDTO>> getInvoicesByStatus(@PathVariable String status) {
        List<InvoiceDTO> invoices = billingService.getInvoicesByStatus(status);
        return ResponseEntity.ok(invoices);
    }
    
    @GetMapping("/invoices")
    public ResponseEntity<List<InvoiceDTO>> getAllInvoices() {
        List<InvoiceDTO> invoices = billingService.getAllInvoices();
        return ResponseEntity.ok(invoices);
    }
    
    @PutMapping("/invoices/{id}/status/{status}")
    public ResponseEntity<InvoiceDTO> updateInvoiceStatus(@PathVariable Long id, @PathVariable String status) {
        try {
            InvoiceDTO updatedInvoice = billingService.updateInvoiceStatus(id, status);
            return ResponseEntity.ok(updatedInvoice);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }
    
    // Payment Endpoints
    @PostMapping("/payments")
    public ResponseEntity<PaymentDTO> processPayment(@RequestBody PaymentDTO paymentDTO) {
        try {
            PaymentDTO processedPayment = billingService.processPayment(paymentDTO);
            return ResponseEntity.status(HttpStatus.CREATED).body(processedPayment);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
    }
    
    @GetMapping("/payments/{id}")
    public ResponseEntity<PaymentDTO> getPaymentById(@PathVariable Long id) {
        try {
            PaymentDTO payment = billingService.getPaymentById(id);
            return ResponseEntity.ok(payment);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }
    
    @GetMapping("/payments/invoice/{invoiceId}")
    public ResponseEntity<List<PaymentDTO>> getPaymentsByInvoiceId(@PathVariable Long invoiceId) {
        List<PaymentDTO> payments = billingService.getPaymentsByInvoiceId(invoiceId);
        return ResponseEntity.ok(payments);
    }
    
    @GetMapping("/payments")
    public ResponseEntity<List<PaymentDTO>> getAllPayments() {
        List<PaymentDTO> payments = billingService.getAllPayments();
        return ResponseEntity.ok(payments);
    }
}
