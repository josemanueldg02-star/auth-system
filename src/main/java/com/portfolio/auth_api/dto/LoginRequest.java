package com.portfolio.auth_api.dto;

// IMPORTS
import lombok.Data;

@Data
public class LoginRequest {
    private String email;
    private String password;
    
}
