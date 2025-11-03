import { useGenerateFinancialReport } from "../hooks/useGenerateFinancialReport";
import {
  DollarSign,
  Calendar,
  TrendingUp,
  Clock,
  UserCheck,
  AlertTriangle,
  BarChart2,
  PiggyBank,
} from "lucide-react";

const Finances = () => {
  const { generateFinancialReport } = useGenerateFinancialReport();

  const finance = [
    {
      title: "Receita Total",
      value: `${generateFinancialReport.receitaTotal.toFixed(2)}`,
      description: "Soma de todos os pagamentos recebidos",
      icon: DollarSign,
      color: "bg-green-600",
      bgColor: "bg-green-600/5",
      textColor: "text-green-600",
      iconColor: "text-green-600",
    },
    {
      title: "Receita Mensal",
      value: `${generateFinancialReport.faturamentoMes.toFixed(2)}`,
      description: "Total recebido neste mês",
      icon: Calendar,
      color: "bg-emerald-500",
      bgColor: "bg-emerald-500/5",
      textColor: "text-emerald-500",
      iconColor: "text-emerald-500",
    },
    {
      title: "Receita Anual",
      value: `${generateFinancialReport.faturamentoAno.toFixed(2)}`,
      description: "Total recebido neste ano",
      icon: TrendingUp,
      color: "bg-blue-500",
      bgColor: "bg-blue-500/5",
      textColor: "text-blue-500",
      iconColor: "text-blue-500",
    },
    {
      title: "Pagamentos Pendentes",
      value: `${generateFinancialReport.pagamentosPendentes.toFixed(2)}`,
      description: "Somatório de valores ainda não pagos",
      icon: Clock,
      color: "bg-yellow-500",
      bgColor: "bg-yellow-500/5",
      textColor: "text-yellow-500",
      iconColor: "text-yellow-500",
    },

    {
      title: "Inadimplência (R$)",
      value: `${generateFinancialReport.pagamentosAtrasados.toFixed(2)}`,
      description: "Valor total em atraso",
      icon: AlertTriangle,
      color: "bg-red-500",
      bgColor: "bg-red-500/5",
      textColor: "text-red-500",
      iconColor: "text-red-500",
    },
    {
      title: "Ticket Médio",
      value: `${generateFinancialReport.ticketmedio.toFixed(2)}`,
      description: "Média de valor por cliente ativo",
      icon: BarChart2,
      color: "bg-purple-500",
      bgColor: "bg-purple-500/5",
      textColor: "text-purple-500",
      iconColor: "text-purple-500",
    },
  ];

  return (
    <div className="p-8 w-full min-h-screen ">
      <div className="w-full flex flex-col gap-2 mb-8">
        <h1 className="md:text-3xl text-2xl font-extrabold text-gray-700 dark:text-white">
          Minhas finanças
        </h1>
        <p className="dark:text-[#9da3a1] text-gray-600 text-sm">
          Seu painel de finanças
        </p>
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {finance.map((f, index) => (
            <div
              key={index}
              className={`dark:bg-gray-800 ${f.bgColor} backdrop-blur-lg p-2 rounded-lg dark:text-white shadow-md border border-gray-200 dark:border-gray-600 flex flex-col scale-up   hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300`}
            >
              <div className="flex justify-between items-center p-4">
                <p className="dark:text-[#9da3a1] text-gray-600 text-sm font-semibold">
                  {f.title}
                </p>
                <div
                  className={`${f.color} w-10 h-10 p-2 rounded-xl text-white  shadow-lg shadow-black/20`}
                >
                  <f.icon />
                </div>
              </div>

              <p
                className={`text-2xl text-gray-700 dark:text-white font-semibold p-4`}
              >
                {f.value ? `R$ ${f.value}` : "R$0.00"}
              </p>
              <p className={`text-center text-md ${f.textColor}`}>
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Finances;
