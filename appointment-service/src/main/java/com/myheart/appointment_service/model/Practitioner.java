package com.myheart.appointment_service.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "practitioners")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Practitioner {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(unique = true, nullable = false)
    private Long userId;
    
    @Column(nullable = false)
    private String firstName;
    
    @Column(nullable = false)
    private String lastName;
    
    private String specialty;
    
    @Column(columnDefinition = "TEXT")
    private String qualifications;
    
    private String phone;
    private String officeAddress;
    
    @Column(updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
}
