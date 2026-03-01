package com.myheart.prescription_service.service;

import com.myheart.prescription_service.dto.PrescriptionDTO;
import com.myheart.prescription_service.model.Prescription;
import com.myheart.prescription_service.repository.PrescriptionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PrescriptionService {
    
    private final PrescriptionRepository prescriptionRepository;
    
    public PrescriptionDTO createPrescription(PrescriptionDTO prescriptionDTO) {
        Prescription prescription = Prescription.builder()
                .patientId(prescriptionDTO.getPatientId())
                .prescribedByDoctorId(prescriptionDTO.getPrescribedByDoctorId())
                .prescriptionDate(prescriptionDTO.getPrescriptionDate() != null ? 
                        prescriptionDTO.getPrescriptionDate() : LocalDate.now())
                .status("ACTIVE")
                .notes(prescriptionDTO.getNotes())
                .refillsRemaining(prescriptionDTO.getRefillsRemaining() != null ? 
                        prescriptionDTO.getRefillsRemaining() : 3)
                .expirationDate(prescriptionDTO.getExpirationDate() != null ? 
                        prescriptionDTO.getExpirationDate() : LocalDate.now().plusMonths(12))
                .build();
        
        Prescription savedPrescription = prescriptionRepository.save(prescription);
        return convertToDTO(savedPrescription);
    }
    
    public PrescriptionDTO getPrescriptionById(Long id) {
        Prescription prescription = prescriptionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Prescription not found with ID: " + id));
        return convertToDTO(prescription);
    }
    
    public List<PrescriptionDTO> getPrescriptionsByPatientId(Long patientId) {
        return prescriptionRepository.findByPatientId(patientId)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public List<PrescriptionDTO> getPrescriptionsByStatus(String status) {
        return prescriptionRepository.findByStatus(status)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public List<PrescriptionDTO> getPrescriptionsByDoctorId(Long doctorId) {
        return prescriptionRepository.findByPrescribedByDoctorId(doctorId)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public List<PrescriptionDTO> getAllPrescriptions() {
        return prescriptionRepository.findAll()
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public PrescriptionDTO updatePrescriptionStatus(Long id, String status) {
        Prescription prescription = prescriptionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Prescription not found with ID: " + id));
        prescription.setStatus(status);
        Prescription updatedPrescription = prescriptionRepository.save(prescription);
        return convertToDTO(updatedPrescription);
    }
    
    public PrescriptionDTO refillPrescription(Long id) {
        Prescription prescription = prescriptionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Prescription not found with ID: " + id));
        
        if (prescription.getRefillsRemaining() <= 0) {
            throw new RuntimeException("No refills remaining for this prescription");
        }
        
        prescription.setRefillsRemaining(prescription.getRefillsRemaining() - 1);
        Prescription updatedPrescription = prescriptionRepository.save(prescription);
        return convertToDTO(updatedPrescription);
    }
    
    public void deletePrescription(Long id) {
        if (!prescriptionRepository.existsById(id)) {
            throw new RuntimeException("Prescription not found with ID: " + id);
        }
        prescriptionRepository.deleteById(id);
    }
    
    private PrescriptionDTO convertToDTO(Prescription prescription) {
        return PrescriptionDTO.builder()
                .id(prescription.getId())
                .patientId(prescription.getPatientId())
                .prescribedByDoctorId(prescription.getPrescribedByDoctorId())
                .prescriptionDate(prescription.getPrescriptionDate())
                .status(prescription.getStatus())
                .notes(prescription.getNotes())
                .refillsRemaining(prescription.getRefillsRemaining())
                .expirationDate(prescription.getExpirationDate())
                .createdAt(prescription.getCreatedAt())
                .updatedAt(prescription.getUpdatedAt())
                .build();
    }
}
