import { decodeToken } from "../../utils/decodeToken";
import { useState, useEffect } from "react";
import { Party } from "./interfaces/party.interface";
import { fetchPartys } from "./services/fetchPartys";
import Modal from "../../components/Model";
import { useModal } from "../../hooks/useModal";
import { Vote } from "./interfaces/vote.interface";
import { MdErrorOutline } from "react-icons/md";
import { GrValidate } from "react-icons/gr";
import { sendVote } from "./services/sendVote";
import { LogoutButton } from "../home/components/Logout";
import { useNavigate } from "react-router-dom";
export const Votacion = () => {
  const navigate = useNavigate();
  const { id_person, sub, exp } = decodeToken();
  const [isOpenModal, openModal, closeModal] = useModal();
  const [isOpenModal2, openModal2, closeModal2] = useModal();
  const [isOpenModal3, openModal3, closeModal3] = useModal();
  const [isOpenModal4, openModal4, closeModal4] = useModal();

  const [partys, setPartys] = useState<Party[]>([]);
  const [selectedParty, setSelectedParty] = useState<number>(0);
  const [resultVote, setResultVote] = useState({ status: 0, message: "" })
  useEffect(() => {
    const fetchData = async () => {
      const fetchedCandidates = await fetchPartys();
      setPartys(fetchedCandidates);
    };
    fetchData();
  }, []);
  const handleSubmit = async () => {
    const newVote: Vote = {
      idElector: id_person,
      idPoliticalParty: selectedParty,
      date: new Date(),
    };
    closeModal();
    const response = await sendVote(newVote);
    if (response.status === 200) {
      setResultVote({ status: 1, message: response.message });
    } else {
      setResultVote({ status: 0, message: response.message });
    }
    openModal2();
  };
  const handleOpenVote = () => {
    if (selectedParty) {
      openModal();
    } else {
      openModal3();
    }
  }

  // Función para redirigir al inicio cuando el tiempo expire
  const handleTimeout = () => {
    localStorage.removeItem("token"); 
    navigate("/");
  }

  const [remainingTime, setRemainingTime] = useState<number>(10); // siempre empieza en 10


  useEffect(() => {
    let remaining = 10; // segundos fijos
    setRemainingTime(remaining);
  
    const intervalId = setInterval(() => {
      remaining -= 1;
      if (remaining <= 0) {
        clearInterval(intervalId);
        handleTimeout(); // redirige al home
      } else {
        setRemainingTime(remaining);
      }
    }, 1000);
  
    return () => clearInterval(intervalId);
  }, [navigate]);

  // Función para calcular el tiempo restante
  const calculateRemainingTime = () => {
    const now = Math.floor(Date.now() / 1000); 
    const remainingTime = exp - now;
    if(remainingTime < 0) handleTimeout(); 
    return remainingTime > 0 ? remainingTime : 0;
  };

  return (
    <div className="min-h-screen px-10 py-10 bg-gray-900 text-white">
  {/* Header */}
  <div className="flex justify-between items-center bg-gray-800 shadow-md py-5 px-5">
    <div className="text-xl font-semibold">Bienvenido {sub}</div>
    <div className="text-lg">
      Tiempo restante en la sesión: {remainingTime} segundos
    </div>
    <div>
      <LogoutButton />
    </div>
  </div>

  {/* Tabla de partidos */}
  <div className="flex w-full justify-center py-10 overflow-x-auto">
    <table className="w-full max-w-[80em] border border-gray-600 text-center">
      <thead className="bg-gray-700 text-white">
        <tr>
          <th className="py-3">idPartido</th>
          <th>Logo</th>
          <th>Marcar</th>
        </tr>
      </thead>
      <tbody>
        {partys.map((party) => (
          <tr
            key={party.id}
            className={`${
              selectedParty === party.id ? "bg-slate-700" : "bg-gray-800"
            } hover:bg-gray-600 border-b border-gray-600`}
            onClick={() => setSelectedParty(party.id)}
          >
            <td className="py-3">{party.id}</td>
            <td className="flex justify-center py-3">
              <img
                src={party.namePoliticalParty}
                alt="party"
                style={{ width: "80px", height: "80px" }}
              />
            </td>
            <td className="py-3">
              <button
                className={`w-10 h-10 rounded-full ${
                  selectedParty === party.id ? "bg-green-400" : "bg-gray-900"
                }`}
              ></button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>

  {/* Botón votar */}
  <div className="flex justify-center mt-8">
    <button
      className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:bg-red-500 transition"
      onClick={handleOpenVote}
    >
      Votar
    </button>
  </div>

  {/* Modales */}
  <Modal isOpen={isOpenModal} closeModal={closeModal} widthModal={25} heightModal={20}>
    <div className="flex flex-col h-full items-center justify-center text-white">
      <h2 className="pb-5 px-5 text-lg">
        Usuario <strong>{sub}</strong> está seguro de votar por:
      </h2>
      <div className="p-3 flex justify-center items-center">
        <img
          src={(partys.find((e) => e.id === selectedParty) || {}).namePoliticalParty || ""}
          alt="party"
          style={{ width: "80px", height: "80px" }}
        />
      </div>
      <div className="flex flex-row justify-between w-full px-10 py-2">
        <button
          className="w-20 bg-green-400 border border-gray-500 hover:bg-green-900 hover:text-white transition"
          onClick={handleSubmit}
        >
          SI
        </button>
        <button
          className="w-20 border border-gray-500 hover:bg-gray-300 transition"
          onClick={closeModal}
        >
          NO
        </button>
      </div>
    </div>
  </Modal>

  <Modal isOpen={isOpenModal3} closeModal={closeModal3} heightModal={5} widthModal={10}>
    <div className="p-5 flex flex-col justify-center items-center gap-2 text-white">
      <MdErrorOutline size={40} color="red" />
      Debe escoger un partido político antes de votar
    </div>
  </Modal>

  <Modal isOpen={isOpenModal2} closeModal={closeModal2} heightModal={5} widthModal={10}>
    <div className="p-5 flex flex-col justify-center items-center gap-3 text-white">
      {resultVote.status ? (
        <GrValidate size={40} color="green" />
      ) : (
        <MdErrorOutline size={40} color="red" />
      )}
      <h2>{resultVote.message}</h2>
    </div>
  </Modal>
</div>

  );
};
