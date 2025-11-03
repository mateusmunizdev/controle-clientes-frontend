import { useState, useEffect } from "react";
import { useClients } from "../hooks/useClients";
import { Link, Navigate, useParams } from "react-router-dom";
import { CornerDownLeft, UserPlus, UserRoundPen } from "lucide-react";

const EditCustomer = () => {
  const { id } = useParams();
  console.log(id);
  const { updateClient, fetchClienteById, plans } = useClients();
  console.log("Planos", plans);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    cpf: "",
    email: "",
    phone: "",
    dataVencimento: "",
    selectedPlan: "",
  });

  useEffect(() => {
    const loadingClient = async () => {
      if (!id) return;

      setLoading(true);
      try {
        const cliente = await fetchClienteById(id);
        console.log("Cliente carregado:", cliente);
        const dados = Array.isArray(cliente) ? cliente[0] : cliente;

        if (dados) {
          const planoCorrespondente = plans.find(
            (plan) => plan.id === dados.planoId
          );

          const ultimoPagamento = dados.pagamentos?.[0];
          let dataFormatada = "";

          if (ultimoPagamento?.dataVencimento) {
            const data = new Date(ultimoPagamento.dataVencimento);
            const dia = String(data.getUTCDate()).padStart(2, "0");
            const mes = String(data.getUTCMonth() + 1).padStart(2, "0");
            const ano = data.getUTCFullYear();
            dataFormatada = `${ano}-${mes}-${dia}`;
          }

          setFormData({
            name: dados.nome || "",
            cpf: dados.cpf || "",
            email: dados.email || "",
            phone: dados.telefone || "",
            selectedPlan: planoCorrespondente?.id || "",
            dataVencimento: dataFormatada,
          });
        }
      } catch (error) {
        console.error("Erro ao carregar cliente:", error);
        alert("Erro ao carregar dados do cliente");
      } finally {
        setLoading(false);
      }
    };

    loadingClient();
  }, [id, plans]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "selectedPlan" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.selectedPlan ||
      !formData.cpf ||
      !formData.email ||
      !formData.phone ||
      !formData.dataVencimento
    ) {
      alert("Por favor, preencha todos os campos.");
      return;
    }

    const planoSelecionado = plans.find(
      (plan) => plan.id === formData.selectedPlan
    );

    if (!planoSelecionado) {
      alert("Por favor, selecione um plano válido.");
      return;
    }

    const clientUpdate = {
      nome: formData.name,
      cpf: formData.cpf,
      email: formData.email,
      telefone: formData.phone,
      planoId: formData.selectedPlan,
      valorMensalidade: planoSelecionado.valorBase,
      dataVencimento: formData.dataVencimento,
    };

    try {
      await updateClient(id, clientUpdate);
      alert("Cliente atualizado com sucesso!");
    } catch (error) {
      alert("Erro ao atualizar cliente.");
      console.error(error);
    }
  };

  if (loading) {
    return (
      <div className="p-8 w-full min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-20 w-20 border-4 border-transparent border-b-[#008c8c] mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-300">
            Carregando dados do cliente...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 w-full min-h-screen">
      <div className="w-full flex justify-between items-center mb-4">
        <div>
          <h1 className="md:text-xl text-lg flex items-center space-x-2">
            <UserRoundPen strokeWidth={3} className="w-7 h-7 text-pink-400" />
            <span className="font-semibold text-gray-700 dark:text-white">
              Editar Dados
            </span>
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            Edição de dados pessoais
          </p>
        </div>
        <Link
          className="flex items-center   text-white   bg-pink-600 hover:bg-pink-700]  px-6 py-3 rounded-full hover:shadow-lg transition-all duration-300 hover:scale-105"
          to="/clientes"
        >
          <CornerDownLeft strokeWidth={3} />
        </Link>
      </div>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-[80%] bg-white dark:bg-[#0d3a49] p-8 rounded-xl shadow-md mx-auto mt-5"
      >
        <div className="flex">
          <div className="mb-4 flex-2">
            <label className="block text-gray-700 dark:text-gray-300 mb-2">
              Nome Completo
            </label>
            <input
              type="text"
              name="name"
              placeholder="Digite seu nome"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-2 border placeholder:text-gray-400 dark:placeholder:text-gray-500 border-gray-300 rounded-md"
            />
          </div>
          <div className="mb-4 flex-1 ml-4">
            <label className="block text-gray-700 dark:text-gray-300 mb-2">
              CPF
            </label>
            <input
              type="text"
              name="cpf"
              placeholder="Digite seu nome"
              value={formData.cpf}
              onChange={handleChange}
              className="w-full p-2 border placeholder:text-gray-400 dark:placeholder:text-gray-500 border-gray-300 rounded-md"
            />
          </div>
        </div>

        <div className="flex">
          <div className="mb-4 flex-2">
            <label className="block text-gray-700 dark:text-gray-300 mb-2">
              E-mail
            </label>
            <input
              type="text"
              name="email"
              placeholder="Digite seu email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-2 border placeholder:text-gray-400 dark:placeholder:text-gray-500 border-gray-300 rounded-md"
            />
          </div>

          <div className="mb-4 flex-1 ml-4">
            <label className="block text-gray-700 dark:text-gray-300 mb-2">
              Numero para contado
            </label>
            <input
              type="number"
              name="phone"
              placeholder="Digite seu numero"
              value={formData.phone}
              onChange={handleChange}
              className="w-full p-2 border placeholder:text-gray-400 dark:placeholder:text-gray-500 border-gray-300 rounded-md"
            />
          </div>
        </div>

        <div className="flex items-center">
          <div className="mb-4 flex-1">
            <label>Data vencimento:</label>
            <input
              type="date"
              name="dataVencimento"
              value={formData.dataVencimento}
              onChange={handleChange}
              className="w-full p-2 border placeholder:text-gray-400 dark:placeholder:text-gray-500 border-gray-300 rounded-xl"
            />
          </div>

          <div className="mb-4 flex-1 ml-4">
            <label>Plano</label>
            <select
              name="selectedPlan"
              value={formData.selectedPlan}
              onChange={(e) =>
                setFormData({ ...formData, selectedPlan: e.target.value })
              }
              className="w-full p-2 border border-gray-300 rounded-xl"
            >
              <option
                className="
              
              bg-white dark:bg-[#0d3a49]
              "
                value=""
              >
                ---Selecione um plano---
              </option>
              {plans.map((plan) => (
                <option
                  className="
              
              bg-white dark:bg-[#0d3a49]
               
              "
                  key={plan.id}
                  value={plan.id}
                >
                  Plano {plan.nome} por R$ {plan.valorBase}/mês
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="flex items-center font-semibold justify-center w-[40%] mx-auto shadow  text-white  bg-pink-600 hover:bg-pink-700  px-6 py-3 rounded-full hover:shadow-lg transition-all duration-300 "
        >
          <UserPlus className="w-4 h-4 mr-2" />
          <span>Salvar alterações</span>
        </button>
      </form>
    </div>
  );
};

export default EditCustomer;
