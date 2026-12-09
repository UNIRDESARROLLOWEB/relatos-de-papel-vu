import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
    const [email, setEmail] = useState("andre@relatos.com");
    const [password, setPassword] = useState("123456");
    const [error, setError] = useState("");
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (login(email, password)) {
            navigate("/profile");
        } else {
            setError("Credenciales incorrectas. Prueba con andre@relatos.com / 123456");
        }
    };

    return (
        <main className="login-wrapper">
            <form className="login-card" onSubmit={handleSubmit}>
                <h2>Iniciar sesión</h2>
                <div className="form-group">
                    <label>Correo</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                </div>
                <div className="form-group">
                    <label>Contraseña</label>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                </div>
                {error && <p className="error-text">{error}</p>}
                <button type="submit" className="btn btn-primary">Entrar</button>
            </form>
        </main>
    );
}