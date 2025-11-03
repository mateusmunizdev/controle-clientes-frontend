import { useClients } from "./useClients";

export const useGenerateFinancialReport = () => {
  const { payments} = useClients();
  

const ano = 2025;
const mes = 9;




  const generateFinancialReport = {
     receitaTotal: payments.filter((pagamento)=> pagamento.status === "PAGO").reduce((total, client) => total + (client.valor || 0), 0),
     pagamentosPendentes: payments.filter((pagamento)=> pagamento.status !== "PAGO").reduce((total, client) => total + (client.valor || 0), 0),
     pagamentosAtrasados: payments.filter((pagamento)=> pagamento.status === "ATRASADO").reduce((total, client) => total + (client.valor || 0), 0),
    ticketmedio: payments.length > 0 ? payments.filter((pagamento)=> pagamento.status === "PAGO").reduce((total, client) => total + (client.valor || 0), 0) / payments.filter((pagamento)=> pagamento.status === "PAGO").length : 0,
   faturamentoMes: payments
  .filter(p => p.status === "PAGO")
  .filter(p => new Date(p.dataPagamento).getUTCMonth() === mes)
  .reduce((acc, p) => acc + p.valor, 0),
   faturamentoAno : payments
  .filter(p => p.status === "PAGO")
  .filter(p => new Date(p.dataPagamento).getUTCFullYear() === ano)
  .reduce((acc, p) => acc + p.valor, 0),

  };

 
  return {generateFinancialReport};
};
