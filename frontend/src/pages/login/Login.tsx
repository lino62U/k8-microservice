import React, { useState } from "react";
import { Auth } from "./interfaces/auth.interface";
import { loginService } from "./services/loginService";
import { useNavigate } from "react-router-dom";
import { decodeToken } from "../../utils/decodeToken";
import { GoToHome } from "../../components/GoToHome";
import { FaUserAlt, FaLock } from "react-icons/fa";

export const Login = () => {
  const navigate = useNavigate();
  const [auth, setAuth] = useState<Auth>({ password: "", userName: "" });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAuth({ ...auth, [e.target.name]: e.target.value });
    setError(null);
  };

  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!auth.password || !auth.userName) {
      setError("Todos los campos son obligatorios");
      return;
    }

    const loginError = await loginService(auth);

    if (loginError) {
      setError(loginError);
    } else {
      const rol = decodeToken()
      if (rol.roles.includes("ROLE_USER")) {
        navigate("/votacion")
      }
      else {
        navigate("/resultado")
      }
    }
  };
  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-900">
    
  
    <div className="flex flex-col gap-6 bg-gray-800 p-10 rounded-lg shadow-lg w-96">
      <h1 className="text-2xl font-bold text-white text-center mb-4">
        Iniciar Sesión
      </h1>
  
      {/* Username */}
      <div className="flex items-center bg-gray-700 rounded-md px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500">
        <FaUserAlt className="text-gray-300 mr-2" />
        <input
          className="w-full bg-gray-700 text-gray-100 outline-none placeholder-gray-400"
          value={auth.userName}
          onChange={handleChange}
          name="userName"
          placeholder="Ingresa tu usuario"
        />
      </div>
  
      {/* Password */}
      <div className="flex items-center bg-gray-700 rounded-md px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500">
        <FaLock className="text-gray-300 mr-2" />
        <input
          className="w-full bg-gray-700 text-gray-100 outline-none placeholder-gray-400"
          value={auth.password}
          onChange={handleChange}
          name="password"
          type="password"
          placeholder="Ingresa tu contraseña"
        />
      </div>
  
      {/* Error */}
      {error && <p className="text-red-500 font-light text-center">{error}</p>}
  
      {/* Botón */}
      <button
        className="bg-blue-700 text-white rounded-md w-full py-2 font-semibold hover:bg-blue-600 transition"
        onClick={handleSubmit}
      >
        Login
      </button>
  
      {/* Links */}
      <div className="flex justify-between text-sm text-gray-300 mt-2">
        <a href="/register" className="hover:text-white transition">
          Registrarse
        </a>
        <a href="/" className="hover:text-white transition">
          Volver al Home
        </a>
      </div>
    </div>
  </div>
  
  );
};
