import { useStatistics } from "../hooks/useStatistics.js";
import { useClients } from "../hooks/useClients.js";
import Loading from "../components/Loading.jsx";
import CustomersGraphical from "../components/CustomersGraphical.jsx";

import {
  Users,
  UserCheck,
  UserX,
  UserMinus,
  DollarSign,
  TrendingUp,
  BarChart4,
  Dot,
  LayoutDashboard,
} from "lucide-react";

const Dashboard = () => {
  const { statistics, loading } = useStatistics();
  const { clients } = useClients();
  const latestCustomers = clients
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  const stats = [
    {
      title: "Total de Clientes",
      value: statistics.total,
      description: "Clientes cadastrados no sistema",
      icon: Users,
      bgColor: "bg-gradient-to-r from-blue-500 to-indigo-500",
      textColor: "text-blue-500",
      iconColor: "text-indigo-400",
    },
    {
      title: "Clientes Ativos",
      value: statistics.ativos,
      description: "Com mensalidade em dia",
      icon: UserCheck,
      bgColor: "bg-gradient-to-r from-green-400 to-emerald-500",
      textColor: "text-emerald-500",
      iconColor: "text-emerald-400",
    },
    {
      title: "Clientes Atrasados",
      value: statistics.atrasado,
      description: "Pagamento em atraso",
      icon: UserX,
      bgColor: "bg-gradient-to-r from-yellow-400 to-amber-500",
      textColor: "text-amber-500",
      iconColor: "text-amber-400",
    },
    {
      title: "Clientes Em Dia",
      value: statistics.emDias,
      description: "Pagamentos confirmados",
      icon: DollarSign,
      bgColor: "bg-gradient-to-r from-green-500 to-lime-400",
      textColor: "text-green-500",
      iconColor: "text-lime-400",
    },
    {
      title: "Clientes Inativos",
      value: statistics.inativos,
      description: "Sem atividade recente",
      icon: UserMinus,
      bgColor: "bg-gradient-to-r from-red-500 to-pink-500",
      textColor: "text-red-500",
      iconColor: "text-pink-400",
    },
    {
      title: "Taxa de Ativos",
      value: statistics.taxaAtivos,
      description: "Percentual de clientes ativos",
      icon: TrendingUp,
      bgColor: "bg-gradient-to-r from-purple-500 to-fuchsia-500",
      textColor: "text-purple-500",
      iconColor: "text-fuchsia-400",
    },
    {
      title: "Taxa de Inadimplência",
      value: statistics.taxaInadimplencia,
      description: "Clientes com inadimplência",
      icon: BarChart4,
      bgColor: "bg-gradient-to-r from-orange-400 to-amber-500",
      textColor: "text-orange-500",
      iconColor: "text-amber-400",
    },
  ];

  return (
    <div className="px-6 py-3 w-full min-h-screen ">
      {loading && <Loading />}
      <div className="w-full flex flex-col gap-2 mb-4">
        <h1 className="md:text-xl text-lg flex items-center space-x-2">
          <LayoutDashboard className="text-pink-400" />
          <span className="font-semibold text-gray-700 dark:text-white">
            Bem-vindo
          </span>
        </h1>
        <p className="dark:text-[#9da3a1] text-gray-600 text-sm">
          Seu painel de controle
        </p>
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`dark:bg-gray-800  bg-white p-1 rounded-lg dark:text-white shadow-md border border-pink-600/10 dark:border-pink-500/20 flex flex-col scale-up   hover:shadow-lg hover:shadow-pink-600/10 transition-all duration-300`}
            >
              <div className="flex justify-between items-center p-4">
                <p className="dark:text-[#9da3a1] text-gray-600 text-md font-semibold">
                  {stat.title}
                </p>
                <div
                  className={`${stat.bgColor} w-10 h-10 p-2 rounded-xl text-white  shadow-lg shadow-black/20`}
                >
                  <stat.icon />
                </div>
              </div>

              <p
                className={`text-2xl text-gray-600 dark:text-white font-bold px-4`}
              >
                {stat.value ? stat.value : 0}
              </p>
              <p className={`text-center text-sm text-gray-500 mb-2 bt-2`}>
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col lg:flex-row gap-4 lg:gap-4 py-2">
        <div className="flex-1 bg-white dark:bg-gray-800 rounded-xl max-h-[300px] shadow-lg p-4 border-pink-600/10 dark:border-pink-500/20 border">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-md font-bold text-gray-700 dark:text-white flex items-center gap-2">
              <span className="inline-block w-2 h-2 bg-black  dark:bg-white rounded-full"></span>
              Clientes Cadastrados Recentes
            </h2>
            <span className="bg-blue-100 text-blue-800 text-xs font-medium px-3 py-1 rounded-full dark:bg-blue-900 dark:text-blue-300">
              {latestCustomers.length} clientes
            </span>
          </div>

          <div className="space-y-3 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
            {latestCustomers.map((client, index) => (
              <div
                key={client.id}
                className="flex items-center gap-1 p-1 rounded-lg bg-gray-50 hover:bg-gray-100 dark:bg-gray-700 dark:hover:bg-gray-600 transition-all duration-300 border border-gray-100 dark:border-gray-600"
              >
                <div>
                  <Dot size={28} />
                </div>
                <div className="flex-1">
                  <p className="font-semibold truncate w-40 text-xs text-gray-600 dark:text-white">
                    {client.nome}
                  </p>
                </div>
                <div className="text-xs text-gray-400 dark:text-gray-500">
                  #{String(index + 1).padStart(2, "0")}
                </div>
              </div>
            ))}
          </div>
        </div>

        <CustomersGraphical />
      </div>
    </div>
  );
};
export default Dashboard;
