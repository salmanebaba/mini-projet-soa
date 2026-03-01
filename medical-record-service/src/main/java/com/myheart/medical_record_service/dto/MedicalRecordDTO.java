package com.myheart.medical_record_service.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MedicalRecordDTO {
    private Long id;
    private Long patientId;
    private Long appointmentId;
    private LocalDate recordDate;
    private String chiefComplaint;
    private String historyOfPresentIllness;
    private String diagnosis;
    private String treatmentPlan;
    private String medications;
    private Long createdByDoctorId;
    private Boolean isConfidential;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
