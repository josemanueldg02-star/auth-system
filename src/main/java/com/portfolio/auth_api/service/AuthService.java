package com.portfolio.auth_api.service;


// IMPORTS
import com.portfolio.auth_api.dto.LoginRequest;
import com.portfolio.auth_api.dto.RegistroRequest;
import com.portfolio.auth_api.model.Usuario;
import com.portfolio.auth_api.repository.UsuarioRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
public class AuthService {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    // Constructor:
    public AuthService(UsuarioRepository usuarioRepository, PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public String registrarUsuario(RegistroRequest request) {
        // 1. Primero, comprobamos si el email ya existe en la Base de Datos.
        if (usuarioRepository.findByEmail(request.getEmail()).isPresent()) {
            return "Error: Este correo ya está en uso.";
        }

        // 2. Molde vacío para el usuario.
        Usuario nuevoUsuario = new Usuario();
        nuevoUsuario.setEmail(request.getEmail());
        nuevoUsuario.setNombre(request.getNombre());

        // 3. Encriptar la contraseña antes de guardarla.
        String contrasenaEncriptada = passwordEncoder.encode(request.getPassword());
        nuevoUsuario.setPassword(contrasenaEncriptada);

        // 4. No se guarda en PostgreSQL.
        usuarioRepository.save(nuevoUsuario);

        return "¡Usuario registrado con éxito!";
    }
    
    // Lógica de Iniciar Sesión.
    public String autenticarUsuario(LoginRequest request) {
        // 1. Buscar el usuario en la Base de Datos.
        Optional<Usuario> usuarioOpt = usuarioRepository.findByEmail(request.getEmail());

        if (usuarioOpt.isEmpty()) {
            return "Error: Credenciales incorrectas.";
        }

        Usuario usuario = usuarioOpt.get();

        // 2. Comparamos la contraseña enviada con el Hash de la Base de Datos.
        if (!passwordEncoder.matches(request.getPassword(), usuario.getPassword())) {
            return "Error: Credenciales incorrectas.";
        }

        // 3. Si todo está OK, generamos un Token VIP.
        return jwtService.generarToken(usuario.getEmail());
    }
}
