package com.myheart.medical_record_service.service;

import com.myheart.medical_record_service.dto.MedicalRecordDTO;
import com.myheart.medical_record_service.model.MedicalRecord;
import com.myheart.medical_record_service.repository.MedicalRecordRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MedicalRecordService {
    
    private final MedicalRecordRepository medicalRecordRepository;
    
    public MedicalRecordDTO createMedicalRecord(MedicalRecordDTO medicalRecordDTO) {
        MedicalRecord medicalRecord = MedicalRecord.builder()
                .patientId(medicalRecordDTO.getPatientId())
                .appointmentId(medicalRecordDTO.getAppointmentId())
                .recordDate(medicalRecordDTO.getRecordDate() != null ? 
                        medicalRecordDTO.getRecordDate() : LocalDate.now())
                .chiefComplaint(medicalRecordDTO.getChiefComplaint())
                .historyOfPresentIllness(medicalRecordDTO.getHistoryOfPresentIllness())
                .diagnosis(medicalRecordDTO.getDiagnosis())
                .treatmentPlan(medicalRecordDTO.getTreatmentPlan())
                .medications(medicalRecordDTO.getMedications())
                .createdByDoctorId(medicalRecordDTO.getCreatedByDoctorId())
                .isConfidential(medicalRecordDTO.getIsConfidential() != null ? 
                        medicalRecordDTO.getIsConfidential() : false)
                .build();
        
        MedicalRecord savedRecord = medicalRecordRepository.save(medicalRecord);
        return convertToDTO(savedRecord);
    }
    
    public MedicalRecordDTO getMedicalRecordById(Long id) {
        MedicalRecord medicalRecord = medicalRecordRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Medical record not found with ID: " + id));
        return convertToDTO(medicalRecord);
    }
    
    public List<MedicalRecordDTO> getMedicalRecordsByPatientId(Long patientId) {
        return medicalRecordRepository.findByPatientId(patientId)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public List<MedicalRecordDTO> getMedicalRecordsByDoctorId(Long doctorId) {
        return medicalRecordRepository.findByCreatedByDoctorId(doctorId)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public List<MedicalRecordDTO> getAllMedicalRecords() {
        return medicalRecordRepository.findAll()
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public MedicalRecordDTO updateMedicalRecord(Long id, MedicalRecordDTO medicalRecordDTO) {
        MedicalRecord medicalRecord = medicalRecordRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Medical record not found with ID: " + id));
        
        if (medicalRecordDTO.getChiefComplaint() != null) {
            medicalRecord.setChiefComplaint(medicalRecordDTO.getChiefComplaint());
        }
        if (medicalRecordDTO.getHistoryOfPresentIllness() != null) {
            medicalRecord.setHistoryOfPresentIllness(medicalRecordDTO.getHistoryOfPresentIllness());
        }
        if (medicalRecordDTO.getDiagnosis() != null) {
            medicalRecord.setDiagnosis(medicalRecordDTO.getDiagnosis());
        }
        if (medicalRecordDTO.getTreatmentPlan() != null) {
            medicalRecord.setTreatmentPlan(medicalRecordDTO.getTreatmentPlan());
        }
        if (medicalRecordDTO.getMedications() != null) {
            medicalRecord.setMedications(medicalRecordDTO.getMedications());
        }
        
        MedicalRecord updatedRecord = medicalRecordRepository.save(medicalRecord);
        return convertToDTO(updatedRecord);
    }
    
    public void deleteMedicalRecord(Long id) {
        if (!medicalRecordRepository.existsById(id)) {
            throw new RuntimeException("Medical record not found with ID: " + id);
        }
        medicalRecordRepository.deleteById(id);
    }
    
    private MedicalRecordDTO convertToDTO(MedicalRecord medicalRecord) {
        return MedicalRecordDTO.builder()
                .id(medicalRecord.getId())
                .patientId(medicalRecord.getPatientId())
                .appointmentId(medicalRecord.getAppointmentId())
                .recordDate(medicalRecord.getRecordDate())
                .chiefComplaint(medicalRecord.getChiefComplaint())
                .historyOfPresentIllness(medicalRecord.getHistoryOfPresentIllness())
                .diagnosis(medicalRecord.getDiagnosis())
                .treatmentPlan(medicalRecord.getTreatmentPlan())
                .medications(medicalRecord.getMedications())
                .createdByDoctorId(medicalRecord.getCreatedByDoctorId())
                .isConfidential(medicalRecord.getIsConfidential())
                .createdAt(medicalRecord.getCreatedAt())
                .updatedAt(medicalRecord.getUpdatedAt())
                .build();
    }
}
