import { Table } from "./components/Table";
import { Candidate } from "./interfaces/candidate.interface";
import { fetchCandidates } from "./services/fetchCandidates";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { TbPointFilled } from "react-icons/tb";
export const Home = () => {
  const [candidates, setCandidates] = useState<Candidate[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const fetchedCandidates = await fetchCandidates();
      setCandidates(fetchedCandidates);
    };

    fetchData();
  }, []);

  return (
<div className="flex flex-col min-h-screen bg-gray-900 text-white">
  {/* Sección de bienvenida */}
  <div className="bg-gray-800 shadow-md">
    <div className="flex flex-col md:flex-row justify-between items-center px-10 py-12 md:py-16 gap-6">
      <h1 className="text-3xl md:text-4xl font-bold">
        Bienvenido a <span className="text-yellow-400">"Elecciones Online"</span>
      </h1>
      <div className="flex gap-4">
        <Link
          to="/register"
          className="px-6 py-3 bg-yellow-400 text-gray-900 font-semibold rounded-lg shadow-md hover:bg-yellow-300 transition"
        >
          Registrarse
        </Link>
        <Link
          to="/login"
          className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-500 transition"
        >
          Iniciar Sesión
        </Link>
      </div>
    </div>
  </div>

  {/* Tabla de candidatos */}
  <div className="flex flex-col justify-center items-center my-20 px-4 w-full">
    <Table candidates={candidates} />
  </div>
</div>


  );
};
