package com.myheart.prescription_service.repository;

import com.myheart.prescription_service.model.Prescription;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface PrescriptionRepository extends JpaRepository<Prescription, Long> {
    List<Prescription> findByPatientId(Long patientId);
    List<Prescription> findByStatus(String status);
    List<Prescription> findByPrescribedByDoctorId(Long doctorId);
    List<Prescription> findByPatientIdAndStatus(Long patientId, String status);
}
