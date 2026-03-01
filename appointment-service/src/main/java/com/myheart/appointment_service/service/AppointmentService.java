package com.myheart.appointment_service.service;

import com.myheart.appointment_service.dto.AppointmentDTO;
import com.myheart.appointment_service.model.Appointment;
import com.myheart.appointment_service.repository.AppointmentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AppointmentService {
    
    private final AppointmentRepository appointmentRepository;
    
    public AppointmentDTO createAppointment(AppointmentDTO appointmentDTO) {
        // Check for scheduling conflicts
        List<Appointment> conflictingAppointments = appointmentRepository
                .findByPractitionerId(appointmentDTO.getPractitionerId())
                .stream()
                .filter(apt -> apt.getStatus().equals("SCHEDULED"))
                .filter(apt -> isConflicting(apt.getAppointmentDate(), 
                        apt.getDurationMinutes(), 
                        appointmentDTO.getAppointmentDate(), 
                        appointmentDTO.getDurationMinutes()))
                .collect(Collectors.toList());
        
        if (!conflictingAppointments.isEmpty()) {
            throw new RuntimeException("Scheduling conflict: Practitioner is not available at this time");
        }
        
        Appointment appointment = Appointment.builder()
                .patientId(appointmentDTO.getPatientId())
                .practitionerId(appointmentDTO.getPractitionerId())
                .appointmentDate(appointmentDTO.getAppointmentDate())
                .durationMinutes(appointmentDTO.getDurationMinutes() != null ? 
                        appointmentDTO.getDurationMinutes() : 30)
                .status("SCHEDULED")
                .reasonForVisit(appointmentDTO.getReasonForVisit())
                .notes(appointmentDTO.getNotes())
                .build();
        
        Appointment savedAppointment = appointmentRepository.save(appointment);
        return convertToDTO(savedAppointment);
    }
    
    public AppointmentDTO getAppointmentById(Long id) {
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Appointment not found with ID: " + id));
        return convertToDTO(appointment);
    }
    
    public List<AppointmentDTO> getAppointmentsByPatientId(Long patientId) {
        return appointmentRepository.findByPatientId(patientId)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public List<AppointmentDTO> getAppointmentsByPractitionerId(Long practitionerId) {
        return appointmentRepository.findByPractitionerId(practitionerId)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public List<AppointmentDTO> getAppointmentsByStatus(String status) {
        return appointmentRepository.findByStatus(status)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public List<AppointmentDTO> getAllAppointments() {
        return appointmentRepository.findAll()
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public AppointmentDTO updateAppointment(Long id, AppointmentDTO appointmentDTO) {
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Appointment not found with ID: " + id));
        
        if (appointmentDTO.getAppointmentDate() != null && 
            !appointmentDTO.getAppointmentDate().equals(appointment.getAppointmentDate())) {
            
            // Check for scheduling conflicts with new date
            List<Appointment> conflictingAppointments = appointmentRepository
                    .findByPractitionerId(appointment.getPractitionerId())
                    .stream()
                    .filter(apt -> !apt.getId().equals(id))
                    .filter(apt -> apt.getStatus().equals("SCHEDULED"))
                    .filter(apt -> isConflicting(apt.getAppointmentDate(), 
                            apt.getDurationMinutes(), 
                            appointmentDTO.getAppointmentDate(), 
                            appointmentDTO.getDurationMinutes()))
                    .collect(Collectors.toList());
            
            if (!conflictingAppointments.isEmpty()) {
                throw new RuntimeException("Scheduling conflict: Practitioner is not available at this time");
            }
            
            appointment.setAppointmentDate(appointmentDTO.getAppointmentDate());
        }
        
        if (appointmentDTO.getReasonForVisit() != null) {
            appointment.setReasonForVisit(appointmentDTO.getReasonForVisit());
        }
        if (appointmentDTO.getNotes() != null) {
            appointment.setNotes(appointmentDTO.getNotes());
        }
        if (appointmentDTO.getStatus() != null) {
            appointment.setStatus(appointmentDTO.getStatus());
        }
        
        Appointment updatedAppointment = appointmentRepository.save(appointment);
        return convertToDTO(updatedAppointment);
    }
    
    public void cancelAppointment(Long id, String cancellationReason) {
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Appointment not found with ID: " + id));
        
        appointment.setStatus("CANCELLED");
        appointment.setCancellationReason(cancellationReason);
        appointmentRepository.save(appointment);
    }
    
    private boolean isConflicting(LocalDateTime start1, Integer duration1, 
                                  LocalDateTime start2, Integer duration2) {
        if (duration1 == null) duration1 = 30;
        if (duration2 == null) duration2 = 30;
        
        LocalDateTime end1 = start1.plusMinutes(duration1);
        LocalDateTime end2 = start2.plusMinutes(duration2);
        
        return !end1.isBefore(start2) && !end2.isBefore(start1);
    }
    
    private AppointmentDTO convertToDTO(Appointment appointment) {
        return AppointmentDTO.builder()
                .id(appointment.getId())
                .patientId(appointment.getPatientId())
                .practitionerId(appointment.getPractitionerId())
                .appointmentDate(appointment.getAppointmentDate())
                .durationMinutes(appointment.getDurationMinutes())
                .status(appointment.getStatus())
                .reasonForVisit(appointment.getReasonForVisit())
                .notes(appointment.getNotes())
                .cancellationReason(appointment.getCancellationReason())
                .createdAt(appointment.getCreatedAt())
                .updatedAt(appointment.getUpdatedAt())
                .build();
    }
}
