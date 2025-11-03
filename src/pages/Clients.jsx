import { Link, useNavigate } from "react-router-dom";
import {
  UserPlus,
  Edit2,
  MoreVertical,
  RotateCcw,
  Users,
  CreditCard,
  Ban,
} from "lucide-react";
import Loading from "../components/Loading";
import { useClients } from "../hooks/useClients";
import { useState } from "react";
import { formatarDataBR } from "../utils/formateDate";
import PaymentMethod from "../components/PaymentMethod";

const Clients = () => {
  const API_PAGAMENTOS = "http://localhost:3000/pagamentos";
  const navigate = useNavigate();
  const { clients, loading, deactivateClient, activateClient, markPayment } =
    useClients();
  const [menuAbertoId, setMenuAbertoId] = useState(null);
  const [filtro, setFiltro] = useState("ativos");
  const [method, setMethod] = useState("");
  const [isPaymentMethodActive, setIsPaymentMethodActive] = useState(false);
  const [idClient, setIdClient] = useState("");

  const clientsFilter = clients.filter((client) =>
    filtro === "ativos" ? client.ativo === true : client.ativo === false
  );

  const getPagamentoBadge = (pagamento) => {
    const styles = {
      PAGO: "text-emerald-700 dark:text-emerald-400",
      ATRASADO: "text-pink-600 dark:text-pink-400",
      PENDENTE: "text-amber-600 dark:text-amber-400",
      INATIVO: "text-gray-600 dark:text-gray-400",
    };
    return `px-3 py-1 rounded-full text-xs font-medium ${
      styles[pagamento] || styles.PENDENTE
    }`;
  };

  const fecharMenu = () => setMenuAbertoId(null);

  useState(() => {
    const handleClickFora = (e) => {
      if (!e.target.closest(".menu-acoes")) fecharMenu();
    };
    document.addEventListener("click", handleClickFora);
    return () => document.removeEventListener("click", handleClickFora);
  }, []);

  const navigateEdit = (id) => navigate(`/editar/${id}`);

  const handleDarBaixa = async (id) => {
    const client = clients.find((c) => c.id === id);
    if (!client) return alert("Cliente não encontrado.");

    if (!method) {
      alert("Por favor, selecione um método de pagamento.");
      return;
    }

    const confirmar = window.confirm(
      `Confirmar baixa do pagamento de ${client.nome}?`
    );
    if (!confirmar) {
      setIsPaymentMethodActive(false);
      return;
    }

    try {
      const res = await fetch(`${API_PAGAMENTOS}?clienteId=${client.id}`);
      if (!res.ok) throw new Error("Erro ao buscar pagamentos");

      const pagamentos = await res.json();

      const pendente = pagamentos
        .filter((p) => p.status === "PENDENTE" || p.status === "ATRASADO")
        .sort(
          (a, b) =>
            new Date(a.dataVencimento).getTime() -
            new Date(b.dataVencimento).getTime()
        )[0];

      if (!pendente) {
        alert("Nenhum pagamento pendente ou atrasado encontrado.");
        return;
      }

      const resposta = await markPayment(pendente.id, method);
      if (!resposta) throw new Error("Erro ao dar baixa no pagamento");

      const atualizado = resposta.clienteAtualizado;
      if (atualizado) {
        alert(`✅ Pagamento de ${client.nome} registrado!`);
        setIsPaymentMethodActive(false);
      }
    } catch (err) {
      console.error("Erro em handleDarBaixa:", err);
      alert("❌ Erro ao registrar pagamento.");
    }
  };

  const ordenarClientes = (clients) => {
    const ordem = { ATRASADO: 1, PAGO: 2, INATIVO: 3 };
    return [...clients].sort(
      (a, b) => (ordem[a.pagamento] || 99) - (ordem[b.pagamento] || 99)
    );
  };

  return (
    <div className="p-6">
      <PaymentMethod
        method={method}
        setMethod={setMethod}
        isPaymentMethodActive={isPaymentMethodActive}
        setIsPaymentMethodActive={() => {
          setIsPaymentMethodActive(!isPaymentMethodActive);
          setTimeout(() => setMethod(""), 300);
        }}
        handleDarBaixa={() => handleDarBaixa(idClient)}
      />

      {loading && <Loading />}

      {menuAbertoId && (
        <div
          className="fixed inset-0 z-50 bg-black/50 w-full h-screen"
          onClick={fecharMenu}
        ></div>
      )}

      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="md:text-xl text-lg flex items-center space-x-2">
            <Users className="w-7 h-7 text-pink-400" />
            <span className="font-semibold text-gray-700 dark:text-white">
              Clientes
            </span>
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            Gerencie seus membros e planos
          </p>
        </div>

        <Link
          to="/cadastro"
          className="flex items-center text-white bg-pink-600 hover:bg-pink-700 px-6 py-3 rounded-full shadow-md hover:shadow-lg transition-all duration-300 hover:scale-[1.03]"
        >
          <UserPlus strokeWidth={3} className="w-5 h-5 mr-2" />
          <span className="font-semibold">Novo Cliente</span>
        </Link>
      </div>

      {/* Filtro */}
      <div className="flex">
        <button
          className={`flex-1 py-2 px-4 font-medium transition-all duration-200 rounded-tl-lg ${
            filtro === "ativos"
              ? "bg-pink-600 text-white"
              : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600"
          }`}
          onClick={() => setFiltro("ativos")}
        >
          Ativos
        </button>

        <button
          className={`flex-1 py-2 px-4 font-medium transition-all duration-200 rounded-tr-lg ${
            filtro === "inativos"
              ? "bg-pink-600 text-white"
              : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600"
          }`}
          onClick={() => setFiltro("inativos")}
        >
          Inativos
        </button>
      </div>

      {/* Tabela */}
      {clientsFilter.length ? (
        <div className="bg-white dark:bg-gray-800 rounded-b-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="overflow-auto">
            <table className="w-full text-sm border-separate border-spacing-0">
              <thead className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 border-b border-gray-200 dark:border-gray-600">
                <tr>
                  {[
                    "Cod",
                    "Cliente",
                    "CPF",
                    "Plano",
                    "Pagamento",
                    "Valor",
                    "Último Pagamento",
                    "Próximo Vencimento",
                    "Ações",
                  ].map((col) => (
                    <th
                      key={col}
                      className="px-4 py-2 text-left text-[11px] font-semibold uppercase tracking-wider"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {ordenarClientes(clientsFilter).map((client, index) => (
                  <tr
                    key={client.id}
                    className={`transition-all duration-150 ${
                      index % 2 === 0
                        ? "bg-white dark:bg-gray-800"
                        : "bg-gray-50 dark:bg-gray-700"
                    } hover:bg-pink-50 dark:hover:bg-pink-900/20`}
                  >
                    <td className="px-2 py-1 text-[12px] text-gray-700 dark:text-gray-300 whitespace-nowrap">
                      #{client.id.replace(/\D/g, "").slice(-4).padStart(4, "0")}
                    </td>
                    <td className="px-3 py-2 whitespace-nowrap">
                      <div className="flex items-center gap-2.5">
                        <p className="text-[12px]  text-gray-700 dark:text-gray-100 truncate max-w-[250px]">
                          {client.nome.toUpperCase()}
                        </p>
                      </div>
                    </td>

                    <td className="px-2 py-1 text-[12px] text-gray-700 dark:text-gray-300 whitespace-nowrap">
                      {client.cpf}
                    </td>

                    <td className="px-3 py-1 text-[12px] text-gray-700 dark:text-gray-300 whitespace-nowrap">
                      {client.plano}
                    </td>

                    <td className="px-3 py-1 whitespace-nowrap">
                      <span
                        className={`${getPagamentoBadge(
                          client.statusPagamento
                        )}`}
                      >
                        {client.statusPagamento === "PAGO"
                          ? "Em dias"
                          : client.statusPagamento === "ATRASADO"
                          ? "Atrasado"
                          : "Pendente"}
                      </span>
                    </td>

                    <td className="px-3 py-1 text-[12px] font-semibold text-gray-700 dark:text-gray-200 whitespace-nowrap">
                      R$ {client.valorMensalidade?.toFixed(2) || "0.00"}
                    </td>

                    <td className="px-3 py-1 text-[12px] text-gray-600 dark:text-gray-400 whitespace-nowrap">
                      {client.dataUltimaBaixa
                        ? formatarDataBR(new Date(client.dataUltimaBaixa))
                        : "_A vencer"}
                    </td>

                    <td className="px-3 py-1 text-[12px] text-gray-600 dark:text-gray-400 whitespace-nowrap">
                      {client.proximoVencimento
                        ? formatarDataBR(new Date(client.proximoVencimento))
                        : "_A calcular"}
                    </td>

                    <td className="px-3 py-1">
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => navigateEdit(client.id)}
                          className="p-1.5 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 transition"
                          title="Editar"
                        >
                          <Edit2 className="w-4.5 h-4.5" />
                        </button>

                        {filtro === "ativos" && (
                          <button
                            onClick={() => {
                              setIdClient(client.id);
                              setIsPaymentMethodActive(!isPaymentMethodActive);
                            }}
                            className="p-1.5 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 text-emerald-600 dark:text-emerald-400 transition"
                            title="Dar baixa"
                          >
                            <CreditCard className="w-4.5 h-4.5" />
                          </button>
                        )}

                        {filtro === "ativos" ? (
                          <button
                            onClick={() => deactivateClient(client.id)}
                            className="p-1.5 rounded-md hover:bg-pink-50 dark:hover:bg-pink-900/20 text-pink-600 dark:text-pink-400 transition"
                            title="Inativar cliente"
                          >
                            <Ban className="w-4.5 h-4.5" />
                          </button>
                        ) : (
                          <button
                            onClick={() => activateClient(client.id)}
                            className="p-1.5 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 transition"
                            title="Reativar cliente"
                          >
                            <RotateCcw className="w-4.5 h-4.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl p-8 max-w-md mx-auto">
            <UserPlus className="w-12 h-12 text-pink-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Nenhum cliente encontrado
            </h3>
            {filtro === "ativos" && (
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Comece adicionando seu primeiro cliente à plataforma
              </p>
            )}
            {filtro === "ativos" && (
              <Link
                to="/cadastro"
                className="flex items-center justify-center text-white bg-pink-600 hover:bg-pink-700 px-6 py-3 rounded-xl shadow-md transition-all duration-300 hover:scale-105"
              >
                <UserPlus className="w-4 h-4 mr-2" />
                Adicionar Cliente
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Clients;
