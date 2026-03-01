package com.myheart.patient_service.repository;

import com.myheart.patient_service.model.Patient;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;
import java.util.List;

@Repository
public interface PatientRepository extends JpaRepository<Patient, Long> {
    Optional<Patient> findByUserId(Long userId);
    List<Patient> findByIsActiveTrue();
    Optional<Patient> findByPhone(String phone);
    Optional<Patient> findByEmail(String email);
}
