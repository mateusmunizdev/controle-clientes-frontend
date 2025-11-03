import { useState } from "react";
import { useClients } from "../hooks/useClients";
import { Link } from "react-router-dom";
import { CornerDownLeft, UserPlus } from "lucide-react";

const NewCustomerRegistration = () => {
  const { createClient, plans } = useClients();

  const [formData, setFormData] = useState({
    name: "",
    cpf: "",
    phone: "",
    email: "",
    dataVencimento: "",
    selectedPlan: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,

      [name]: name === "selectedPlan" ? Number(value) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const planoSelecionado = plans.find(
      (plan) => plan.id === formData.selectedPlan
    );

    if (!planoSelecionado) {
      alert("Por favor, selecione um plano válido.");
      return;
    }

    const newCliente = {
      nome: formData.name,
      cpf: formData.cpf,
      telefone: formData.phone,
      email: formData.email,
      planoId: planoSelecionado.id,
      valorMensalidade: Number(planoSelecionado.valorBase),

      dataVencimento: formData.dataVencimento,
    };

    console.log("📦 Enviando cliente:", newCliente);
    createClient(newCliente);

    setFormData({
      name: "",
      cpf: "",
      phone: "",
      email: "",
      selectedPlan: "",
      dataVencimento: "",
    });
  };

  return (
    <div className="p-8 w-full min-h-screen">
      <div className="w-full flex justify-between items-center mb-4">
        <div>
          <h1 className="md:text-xl text-lg flex items-center space-x-2">
            <UserPlus strokeWidth={3} className="w-7 h-7 text-pink-400" />
            <span className="font-semibold text-gray-700 dark:text-white">
              Cadastro
            </span>
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            Cadastro de novos clientes
          </p>
        </div>

        <Link
          title="Voltar para clientes"
          className="flex items-center   text-white   bg-pink-600 hover:bg-pink-700]  px-6 py-3 rounded-full hover:shadow-lg transition-all duration-300 hover:scale-105"
          to="/clientes"
        >
          <CornerDownLeft strokeWidth={3} />
        </Link>
      </div>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-[80%] bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md mx-auto mt-5"
      >
        <div className="flex items-center gap-3 mb-5">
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
              className="w-full p-2 border placeholder:text-gray-400 dark:placeholder:text-gray-500 border-gray-600 rounded-lg"
            />
          </div>
          <div className="mb-4 flex-1">
            <label className="block text-gray-700 dark:text-gray-300 mb-2">
              CPF
            </label>
            <input
              type="text"
              name="cpf"
              placeholder="Digite seu cpf"
              value={formData.cpf}
              onChange={handleChange}
              className="w-full p-2 border placeholder:text-gray-400 dark:placeholder:text-gray-500 border-gray-600 rounded-lg"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 mb-5">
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
              className="w-full p-2 border placeholder:text-gray-400 dark:placeholder:text-gray-500 border-gray-600 rounded-lg"
            />
          </div>

          <div className="mb-4 flex-1">
            <label className="block text-gray-700 dark:text-gray-300 mb-2">
              Numero para contado
            </label>
            <input
              type="text"
              name="phone"
              placeholder="Digite seu número"
              value={formData.phone}
              onChange={handleChange}
              className="w-full p-2 border placeholder:text-gray-400 dark:placeholder:text-gray-500 border-gray-600 rounded-lg"
            />
          </div>
        </div>
        <div className="flex items-center gap-3 mb-5">
          <div className="mb-4 flex-1">
            <label>Data vencimento:</label>
            <input
              type="date"
              name="dataVencimento"
              value={formData.dataVencimento}
              onChange={handleChange}
              className="w-full p-2 border placeholder:text-gray-400 dark:placeholder:text-gray-500 border-gray-600 rounded-lg"
            />
          </div>

          <div className="mb-4 flex-1">
            <label>Plano</label>
            <select
              name="selectedPlan"
              value={formData.selectedPlan}
              onChange={(e) => {
                setFormData({ ...formData, selectedPlan: e.target.value });
              }}
              className="w-full p-2.5 border border-gray-600 rounded-xl"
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
                  {plan.nome} por R$ {plan.valorBase}/mês
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="flex items-center font-semibold justify-center w-[40%] mx-auto shadow  text-white  bg-pink-600 hover:bg-pink-700  px-6 py-3 rounded-full hover:shadow-lg transition-all duration-300 "
        >
          <UserPlus size={18} className=" mr-2" strokeWidth={3} />
          <span>Cadastrar Cliente</span>
        </button>
      </form>
    </div>
  );
};

export default NewCustomerRegistration;
