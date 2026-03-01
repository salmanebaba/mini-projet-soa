package com.myheart.appointment_service.repository;

import com.myheart.appointment_service.model.Practitioner;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;
import java.util.List;

@Repository
public interface PractitionerRepository extends JpaRepository<Practitioner, Long> {
    Optional<Practitioner> findByUserId(Long userId);
    List<Practitioner> findBySpecialty(String specialty);
}
