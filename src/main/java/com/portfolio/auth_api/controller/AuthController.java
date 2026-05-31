package com.portfolio.auth_api.controller;

// IMPORTS
import com.portfolio.auth_api.dto.RegistroRequest;
import com.portfolio.auth_api.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.portfolio.auth_api.dto.LoginRequest;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    // POST a http://localhost:8082/api/auth/registro
    @PostMapping("/registro")
    public ResponseEntity<String> registrar(@RequestBody RegistroRequest request) {

        String respuesta = authService.registrarUsuario(request);

        if (respuesta.startsWith("Error")) {
            return ResponseEntity.badRequest().body(respuesta);
        }

        return ResponseEntity.ok(respuesta);
    }

    @PostMapping("/login")
    public ResponseEntity<String> login(@RequestBody LoginRequest request) {

        String respuesta = authService.autenticarUsuario(request);

        if (respuesta.startsWith("Error")) {
            return ResponseEntity.status(401).body(respuesta);
        }

        return ResponseEntity.ok(respuesta);
    }
    
}
