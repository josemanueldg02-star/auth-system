package com.portfolio.auth_api.dto;

// IMPORTS
import lombok.Data;

@Data
public class RegistroRequest {
    private String email;
    private String password;
    private String nombre;
}
