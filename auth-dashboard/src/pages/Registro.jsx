import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Registro = () => {
  // Los 3 "cajones" de memoria para nuestros campos
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [mensaje, setMensaje] = useState({ texto: '', esError: false }); // Para mostrar éxito o error
  const navigate = useNavigate();

  const handleRegistro = async (e) => {
    e.preventDefault();
    setMensaje({ texto: '', esError: false });

    try {
      // Llamamos a la puerta de registro de Java
      const response = await fetch('http://localhost:8082/api/auth/registro', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, email, password }),
      });

      const data = await response.text();

      if (response.ok) {
        // Si Java dice OK, mostramos mensaje verde y a los 2 segundos lo mandamos a loguearse
        setMensaje({ texto: data, esError: false });
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      } else {
        // Si falla (ej. correo ya existe), mensaje rojo
        setMensaje({ texto: data, esError: true });
      }
    } catch (err) {
      setMensaje({ texto: 'Error de conexión con el servidor.', esError: true });
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', textAlign: 'center', fontFamily: 'sans-serif' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '20px', lineHeight: '1.4' }}>
  📝 Crear Cuenta Nueva
  </h1>
      
      {/* Pintamos el mensaje de rojo o verde según corresponda */}
      {mensaje.texto && (
        <p style={{ color: mensaje.esError ? '#ff4d4d' : '#28a745', fontWeight: 'bold' }}>
          {mensaje.texto}
        </p>
      )}

      <form onSubmit={handleRegistro} style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>
        <input
          type="text"
          placeholder="Tu Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
          style={{ padding: '12px', fontSize: '16px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
        <input
          type="email"
          placeholder="Tu correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ padding: '12px', fontSize: '16px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
        <input
          type="password"
          placeholder="Crea una contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ padding: '12px', fontSize: '16px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
        <button 
          type="submit" 
          style={{ padding: '12px', fontSize: '16px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
        >
          Registrarme
        </button>
      </form>
      
      <p style={{ marginTop: '20px' }}>
        ¿Ya tienes cuenta?{' '}
        <span 
          onClick={() => navigate('/login')} 
          style={{ color: '#007bff', cursor: 'pointer', textDecoration: 'underline' }}
        >
          Inicia Sesión aquí
        </span>
      </p>
    </div>
  );
};

export default Registro;