package org.example.internshiptracking.dto;

import jakarta.validation.constraints.NotBlank;

public class StudentDTO {

    @NotBlank(message = "Stajyer adı boş olamaz")
    private String name;

    @NotBlank(message = "Firma adı boş olamaz")
    private String email;

    @NotBlank(message = "Pozisyon boş olamaz")
    private String department;

    public StudentDTO() {
    }

    public StudentDTO(String name, String email, String department) {
        this.name = name;
        this.email = email;
        this.department = department;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }
}