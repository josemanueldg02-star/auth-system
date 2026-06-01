import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const navigate = useNavigate();

    // MOTOR DE ENVÍO.
    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const response = await fetch('http://localhost:8082/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.text();

            if (response.ok) {
                localStorage.setItem('token', data);
                navigate('/dashboard');
            } else {
                setError(data);
            }
        } catch (err) {
            setError('Error al conectar con el servidor. ¿Está Java encendido?');
        }
    };

    // DISEÑO
    return (
        <div style={{ maxWidth: '400px', margin: '50px auto', textAlign: 'center', fontFamily: 'sans-serif' }}>
            <h1> Iniciar Sesión 🔐 </h1>
            {error && <p style={{ color: '#ff4d', fontWeight: 'bold' }}>{error}</p>}

            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>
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
                placeholder="Tu ccontraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{ padding: '12px', fontSize: '16px', borderRadius: '5px', border: '1px solid #ccc' }}
                />
                <button
                    type="submit"
                    style={{ padding: '12px', fontSize: '16px', backgroundColor: '#007vff', color: 'white', border: 'none', borderRadius: '5px', cursos: 'pointer' }}
                    >
                        Entrar al Sistema
                    </button>
            </form>

            <p style={{ marginTop: '20px' }}>
                ¿No tienes cuenta?{' '}
                <span
                onClick={() => navigate('/registro')}
                style={{ color: '#007bff', cursor: 'pointer', textDecoration: 'underline' }}
                >
                    Regístrate aquí
                </span>
            </p>
        </div>
    );
};

export default Login;
