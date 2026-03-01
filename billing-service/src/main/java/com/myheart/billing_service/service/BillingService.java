package com.myheart.billing_service.service;

import com.myheart.billing_service.dto.InvoiceDTO;
import com.myheart.billing_service.dto.PaymentDTO;
import com.myheart.billing_service.model.Invoice;
import com.myheart.billing_service.model.Payment;
import com.myheart.billing_service.repository.InvoiceRepository;
import com.myheart.billing_service.repository.PaymentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;
import java.math.BigDecimal;

@Service
@RequiredArgsConstructor
public class BillingService {
    
    private final InvoiceRepository invoiceRepository;
    private final PaymentRepository paymentRepository;
    
    public InvoiceDTO createInvoice(InvoiceDTO invoiceDTO) {
        Invoice invoice = Invoice.builder()
                .patientId(invoiceDTO.getPatientId())
                .appointmentId(invoiceDTO.getAppointmentId())
                .invoiceDate(invoiceDTO.getInvoiceDate() != null ? 
                        invoiceDTO.getInvoiceDate() : LocalDate.now())
                .dueDate(invoiceDTO.getDueDate() != null ? 
                        invoiceDTO.getDueDate() : LocalDate.now().plusDays(30))
                .amount(invoiceDTO.getAmount())
                .status("PENDING")
                .notes(invoiceDTO.getNotes())
                .build();
        
        Invoice savedInvoice = invoiceRepository.save(invoice);
        return convertInvoiceToDTO(savedInvoice);
    }
    
    public InvoiceDTO getInvoiceById(Long id) {
        Invoice invoice = invoiceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Invoice not found with ID: " + id));
        return convertInvoiceToDTO(invoice);
    }
    
    public List<InvoiceDTO> getInvoicesByPatientId(Long patientId) {
        return invoiceRepository.findByPatientId(patientId)
                .stream()
                .map(this::convertInvoiceToDTO)
                .collect(Collectors.toList());
    }
    
    public List<InvoiceDTO> getInvoicesByStatus(String status) {
        return invoiceRepository.findByStatus(status)
                .stream()
                .map(this::convertInvoiceToDTO)
                .collect(Collectors.toList());
    }
    
    public List<InvoiceDTO> getAllInvoices() {
        return invoiceRepository.findAll()
                .stream()
                .map(this::convertInvoiceToDTO)
                .collect(Collectors.toList());
    }
    
    public InvoiceDTO updateInvoiceStatus(Long id, String status) {
        Invoice invoice = invoiceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Invoice not found with ID: " + id));
        invoice.setStatus(status);
        Invoice updatedInvoice = invoiceRepository.save(invoice);
        return convertInvoiceToDTO(updatedInvoice);
    }
    
    public PaymentDTO processPayment(PaymentDTO paymentDTO) {
        Invoice invoice = invoiceRepository.findById(paymentDTO.getInvoiceId())
                .orElseThrow(() -> new RuntimeException("Invoice not found"));
        
        if (paymentDTO.getAmount().compareTo(invoice.getAmount()) > 0) {
            throw new RuntimeException("Payment amount exceeds invoice amount");
        }
        
        Payment payment = Payment.builder()
                .invoiceId(paymentDTO.getInvoiceId())
                .paymentDate(paymentDTO.getPaymentDate() != null ? 
                        paymentDTO.getPaymentDate() : LocalDate.now())
                .amount(paymentDTO.getAmount())
                .paymentMethod(paymentDTO.getPaymentMethod())
                .status("COMPLETED")
                .transactionId(paymentDTO.getTransactionId())
                .notes(paymentDTO.getNotes())
                .build();
        
        Payment savedPayment = paymentRepository.save(payment);
        
        // Update invoice status if fully paid
        if (paymentDTO.getAmount().compareTo(invoice.getAmount()) >= 0) {
            invoice.setStatus("PAID");
            invoiceRepository.save(invoice);
        }
        
        return convertPaymentToDTO(savedPayment);
    }
    
    public PaymentDTO getPaymentById(Long id) {
        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Payment not found with ID: " + id));
        return convertPaymentToDTO(payment);
    }
    
    public List<PaymentDTO> getPaymentsByInvoiceId(Long invoiceId) {
        return paymentRepository.findByInvoiceId(invoiceId)
                .stream()
                .map(this::convertPaymentToDTO)
                .collect(Collectors.toList());
    }
    
    public List<PaymentDTO> getAllPayments() {
        return paymentRepository.findAll()
                .stream()
                .map(this::convertPaymentToDTO)
                .collect(Collectors.toList());
    }
    
    private InvoiceDTO convertInvoiceToDTO(Invoice invoice) {
        return InvoiceDTO.builder()
                .id(invoice.getId())
                .patientId(invoice.getPatientId())
                .appointmentId(invoice.getAppointmentId())
                .invoiceDate(invoice.getInvoiceDate())
                .dueDate(invoice.getDueDate())
                .amount(invoice.getAmount())
                .status(invoice.getStatus())
                .notes(invoice.getNotes())
                .createdAt(invoice.getCreatedAt())
                .updatedAt(invoice.getUpdatedAt())
                .build();
    }
    
    private PaymentDTO convertPaymentToDTO(Payment payment) {
        return PaymentDTO.builder()
                .id(payment.getId())
                .invoiceId(payment.getInvoiceId())
                .paymentDate(payment.getPaymentDate())
                .amount(payment.getAmount())
                .paymentMethod(payment.getPaymentMethod())
                .status(payment.getStatus())
                .transactionId(payment.getTransactionId())
                .notes(payment.getNotes())
                .createdAt(payment.getCreatedAt())
                .build();
    }
}
