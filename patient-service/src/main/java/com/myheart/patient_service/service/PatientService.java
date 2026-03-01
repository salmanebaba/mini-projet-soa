package com.myheart.patient_service.service;

import com.myheart.patient_service.dto.PatientDTO;
import com.myheart.patient_service.model.Patient;
import com.myheart.patient_service.repository.PatientRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PatientService {
    
    private final PatientRepository patientRepository;
    
    public PatientDTO createPatient(PatientDTO patientDTO) {
        if (patientRepository.findByUserId(patientDTO.getUserId()).isPresent()) {
            throw new RuntimeException("Patient with this user ID already exists");
        }
        
        Patient patient = Patient.builder()
                .userId(patientDTO.getUserId())
                .firstName(patientDTO.getFirstName())
                .lastName(patientDTO.getLastName())
                .dateOfBirth(patientDTO.getDateOfBirth())
                .gender(patientDTO.getGender())
                .phone(patientDTO.getPhone())
                .address(patientDTO.getAddress())
                .city(patientDTO.getCity())
                .postalCode(patientDTO.getPostalCode())
                .country(patientDTO.getCountry())
                .emergencyContact(patientDTO.getEmergencyContact())
                .emergencyPhone(patientDTO.getEmergencyPhone())
                .bloodType(patientDTO.getBloodType())
                .allergies(patientDTO.getAllergies())
                .medicationHistory(patientDTO.getMedicationHistory())
                .isActive(true)
                .build();
        
        Patient savedPatient = patientRepository.save(patient);
        return convertToDTO(savedPatient);
    }
    
    public PatientDTO getPatientById(Long id) {
        Patient patient = patientRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Patient not found with ID: " + id));
        return convertToDTO(patient);
    }
    
    public PatientDTO getPatientByUserId(Long userId) {
        Patient patient = patientRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Patient not found with user ID: " + userId));
        return convertToDTO(patient);
    }
    
    public List<PatientDTO> getAllPatients() {
        return patientRepository.findAll()
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public List<PatientDTO> getActivePatients() {
        return patientRepository.findByIsActiveTrue()
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public PatientDTO updatePatient(Long id, PatientDTO patientDTO) {
        Patient patient = patientRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Patient not found with ID: " + id));
        
        if (patientDTO.getFirstName() != null) {
            patient.setFirstName(patientDTO.getFirstName());
        }
        if (patientDTO.getLastName() != null) {
            patient.setLastName(patientDTO.getLastName());
        }
        if (patientDTO.getPhone() != null) {
            patient.setPhone(patientDTO.getPhone());
        }
        if (patientDTO.getAddress() != null) {
            patient.setAddress(patientDTO.getAddress());
        }
        if (patientDTO.getCity() != null) {
            patient.setCity(patientDTO.getCity());
        }
        if (patientDTO.getPostalCode() != null) {
            patient.setPostalCode(patientDTO.getPostalCode());
        }
        if (patientDTO.getCountry() != null) {
            patient.setCountry(patientDTO.getCountry());
        }
        if (patientDTO.getEmergencyContact() != null) {
            patient.setEmergencyContact(patientDTO.getEmergencyContact());
        }
        if (patientDTO.getEmergencyPhone() != null) {
            patient.setEmergencyPhone(patientDTO.getEmergencyPhone());
        }
        if (patientDTO.getAllergies() != null) {
            patient.setAllergies(patientDTO.getAllergies());
        }
        if (patientDTO.getMedicationHistory() != null) {
            patient.setMedicationHistory(patientDTO.getMedicationHistory());
        }
        
        Patient updatedPatient = patientRepository.save(patient);
        return convertToDTO(updatedPatient);
    }
    
    public void deletePatient(Long id) {
        Patient patient = patientRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Patient not found with ID: " + id));
        patient.setIsActive(false);
        patientRepository.save(patient);
    }
    
    private PatientDTO convertToDTO(Patient patient) {
        return PatientDTO.builder()
                .id(patient.getId())
                .userId(patient.getUserId())
                .firstName(patient.getFirstName())
                .lastName(patient.getLastName())
                .dateOfBirth(patient.getDateOfBirth())
                .gender(patient.getGender())
                .phone(patient.getPhone())
                .address(patient.getAddress())
                .city(patient.getCity())
                .postalCode(patient.getPostalCode())
                .country(patient.getCountry())
                .emergencyContact(patient.getEmergencyContact())
                .emergencyPhone(patient.getEmergencyPhone())
                .bloodType(patient.getBloodType())
                .allergies(patient.getAllergies())
                .medicationHistory(patient.getMedicationHistory())
                .isActive(patient.getIsActive())
                .createdAt(patient.getCreatedAt())
                .updatedAt(patient.getUpdatedAt())
                .build();
    }
}
