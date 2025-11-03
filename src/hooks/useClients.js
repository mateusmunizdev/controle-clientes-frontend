import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { LogoContext } from "../contexts/LogoContext";

const API_CLIENTES = "http://localhost:3000/clientes";
const API_PLANOS = "http://localhost:3000/planos";
const API_PAGAMENTOS = "http://localhost:3000/pagamentos";
const LOGO_URL = "http://localhost:3000/uploads/logo.webp";

export const useClients = () => {
  const navigate = useNavigate();
  const { setLogo } = useContext(LogoContext);
  const [clients, setClients] = useState([]);
  const [payments, setPayments] = useState([]);
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const startLoading = () => setLoading(true);
  const stopLoading = () => setLoading(false);


  // ========================================

  const postLogo = async (file) => {
    if (!file) return null;
    const formData = new FormData();
    formData.append("logo", file);

    try {
      setLoading(true);
      const res = await fetch("http://localhost:3000/upload/logo", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.url) {
        setLogo(`${data.url}?t=${new Date().getTime()}`);
        return data.url;
      } else {
        throw new Error("Erro ao enviar logo");
      }
    } catch (err) {
      console.error("Erro ao enviar logo:", err);
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const getLogo = () => {
    setLogo(LOGO_URL);
    return LOGO_URL;
  };

  // ========================================
  // CLIENTES
  // ========================================

  const fetchClients = async (filtroNome = "") => {
    startLoading();
    setError(null);

    try {
      const url = filtroNome
        ? `${API_CLIENTES}?nome=${encodeURIComponent(filtroNome)}`
        : API_CLIENTES;
      const response = await fetch(url);
      if (!response.ok) throw new Error("Erro ao buscar clientes");

      const data = await response.json();
      setClients(data);
    } catch (err) {
      console.error("Erro ao buscar clientes:", err);
      setError(err.message);
    } finally {
      stopLoading();
    }
  };



   const fetchClienteById = async (id) => {
    try {
      const res = await fetch(`${API_CLIENTES}/${id}`);
      if (!res.ok) throw new Error("Cliente não encontrado");
      return await res.json();
    } catch (err) {
      console.error("Erro ao buscar cliente:", err);
      return null;
    }
  };


  /////////////////////////////////Fetch Planos /////////////////////////////////

  const fetchPlans = async () => {
    startLoading();
    setError(null);

    try {
      const url = API_PLANOS;
      const response = await fetch(url);
      if (!response.ok) throw new Error("Erro ao buscar planos");

      const data = await response.json();
      setPlans(data);
    } catch (err) {
      console.error("Erro ao buscar planos:", err);
      setError(err.message);
    } finally {
      stopLoading();
    }
  };


  // CRIA CLIENTE
  // ========================================

  const createClient = async (clienteData) => {
    startLoading();
    setError(null);

    try {
      const res = await fetch(API_CLIENTES, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(clienteData),
      });

      if (!res.ok) {
        const erro = await res.json();
        throw new Error(erro.error || "Erro ao criar cliente");
      }


      const { cliente, message } = await res.json();

      
      setClients((prev) => [...prev, cliente]);

      alert(message || "Cliente cadastrado com sucesso!");
      navigate("/clientes");
      return cliente;
    } catch (err) {
      console.error("❌ Erro ao criar cliente:", err);
      setError(err.message);
      alert(`Erro ao criar cliente: ${err.message}`);
      return null;
    } finally {
      stopLoading();
    }
  };

  
  const updateClient = async (id, clienteData) => {
    startLoading();
    setError(null);
    try {
      const res = await fetch(`${API_CLIENTES}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(clienteData),
      });
      if (!res.ok) throw new Error("Erro ao atualizar cliente");

      const atualizado = await res.json();
      setClients((prev) => prev.map((c) => (c.id === id ? atualizado : c)));
      navigate("/clientes");
      return atualizado;
    } catch (err) {
      console.error("Erro ao atualizar cliente:", err);
      setError(err.message);
      return null;
    } finally {
      stopLoading();
    }
  };

  const deactivateClient = async (id) => {
    const confirmar = window.confirm(
      "Tem certeza que deseja inativar este cliente?"
    );
    if (!confirmar) return;

    startLoading();
    setError(null);

    try {
    

      const res = await fetch(`${API_CLIENTES}/${id}/inativar`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
      });

      if (!res.ok) {
        const erro = await res.json();
        throw new Error(erro.error || "Erro ao inativar cliente");
      }

      const data = await res.json();

      

      alert(`✅ Cliente "${data.cliente.nome}" inativado com sucesso!`);
      fetchClients()
     
    } catch (err) {
      console.error("❌ Erro ao inativar cliente:", err);
      setError(err.message);
      alert(`Erro: ${err.message}`);
    } finally {
      stopLoading();
    }
  };








   const activateClient = async (id) => {
    const confirmar = window.confirm(
      "Tem certeza que deseja reativar este cliente?"
    );
    if (!confirmar) return;

    startLoading();
    setError(null);

    try {
    

      const res = await fetch(`${API_CLIENTES}/${id}/reativar`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
      });

      if (!res.ok) {
        const erro = await res.json();
        throw new Error(erro.error || "Erro ao inativar cliente");
      }

      const data = await res.json();

     

      alert(`✅ Cliente "${data.cliente.nome}" reativado com sucesso!`);
     fetchClients()
    } catch (err) {
      console.error("❌ Erro ao reativar cliente:", err);
      setError(err.message);
      alert(`Erro: ${err.message}`);
    } finally {
      stopLoading();
    }
  };
  //  ===========================PAGAMENTOS===========================


  const markPayment = async (pagamentoId, metodo) => {
    startLoading();
    try {
      const res = await fetch(`${API_PAGAMENTOS}/${pagamentoId}/baixa`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          metodo,
          dataPagamento: new Date().toISOString(),
        }),
      });

      if (!res.ok) throw new Error("Erro ao dar baixa no pagamento");
      const data = await res.json();

      return data; 
    } catch (err) {
      console.error("Erro ao dar baixa no pagamento:", err);
      setError(err.message);
      return null;
    } finally {
      stopLoading();
      fetchClients(); 
    }
  };

  const fetchPayments = async () => {
    startLoading();
    setError(null);

    try {
      const response = await fetch(API_PAGAMENTOS);
      if (!response.ok) throw new Error("Erro ao buscar clientes");

      const data = await response.json();
      setPayments(data);
    } catch (err) {
      console.error("Erro ao buscar clientes:", err);
      setError(err.message);
    } finally {
      stopLoading();
    }
  };

  useEffect(() => {
    fetchClients();
    fetchPayments();
    fetchPlans();
    getLogo();
  }, []);

  return {
    clients,
    plans,
    payments,
    loading,
    error,
    fetchClients,
    fetchClienteById,
    createClient,
    updateClient,
    deactivateClient,
    activateClient,
    markPayment,
    postLogo,
    getLogo,
  };
};
