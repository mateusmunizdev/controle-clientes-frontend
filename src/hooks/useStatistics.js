import {useClients, } from "./useClients";

export const useStatistics = () => {
  const { clients, payments, loading, error } = useClients();
  console.log(payments);
  const statistics = {
    total: clients.length,
    ativos: clients.filter(c => c.ativo === true).length,
    inativos: clients.filter(c => c.ativo === false).length,
    emDias: clients.filter(c => c.statusPagamento === "PENDENTE" && c.ativo === true).length,
    atrasado: clients.filter(c => c.statusPagamento=== "ATRASADO").length,
    taxaInadimplencia : clients.length > 0 ? `${Math.round((clients.filter(c => c.statusPagamento === "ATRASADO").length / clients.length) * 100)}%` : "0%",
    taxaAtivos: clients.length > 0 ? `${Math.round((clients.filter(c => c.ativo === true).length / clients.length) * 100)}%` : "0%",
   
  };

  return { statistics, loading, error };
};