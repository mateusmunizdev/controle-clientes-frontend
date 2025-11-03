import { CircleX, CreditCard } from "lucide-react";

const PaymentMethod = ({
  method,
  setMethod,
  isPaymentMethodActive,
  handleDarBaixa,
  setIsPaymentMethodActive,
}) => {
  return (
    <div>
      {/* Fundo escurecido */}
      {isPaymentMethodActive && (
        <div
          onClick={setIsPaymentMethodActive}
          className={`fixed inset-0 bg-black/40 backdrop-blur-xs z-50 transition-opacity duration-500`}
        ></div>
      )}

      {/* Modal central */}
      <div
        className={`${
          isPaymentMethodActive
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-95 -translate-y-5 pointer-events-none"
        } fixed left-1/2 top-[30%] -translate-x-1/2 -translate-y-[30%] z-50 
        w-[90%] max-w-[380px] bg-white dark:bg-[#0f3e4c] text-gray-800 dark:text-gray-100
        shadow-2xl rounded-2xl border border-gray-200 dark:border-gray-700 
        p-6 flex flex-col items-center gap-5 transition-all duration-300`}
      >
        <div title="Cancelar">
          <CircleX
            onClick={setIsPaymentMethodActive}
            className="absolute top-4 right-4 w-5 h-5 cursor-pointer hover:text-red-500 active:scale-90 transition-all duration-200"
          />
        </div>

        <h2 className="text-lg font-semibold tracking-tight">
          Selecionar forma de pagamento
        </h2>

        <div className="flex flex-col gap-2 w-full">
          <label className="text-sm font-medium text-gray-600 dark:text-gray-300">
            Método:
          </label>
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            className="w-full p-2.5 rounded-md border border-gray-300 dark:border-gray-600 
                       bg-gray-50 dark:bg-gray-800 
                       focus:ring-2 focus:ring-cyan-700 outline-none 
                       transition-all duration-200"
          >
            <option value="">---- selecione ----</option>
            <option value="PIX">Pix</option>
            <option value="CARTÃO">Cartão</option>
            <option value="DINHEIRO">Dinheiro</option>
          </select>
        </div>

        <button
          onClick={handleDarBaixa}
          className="flex items-center justify-center gap-3  text-white  bg-[#008c8c] w-full  px-6 py-3 rounded-xl shadow-lg transition-all duration-300 "
        >
          <CreditCard /> <span>Dar baixa</span>
        </button>
      </div>
    </div>
  );
};

export default PaymentMethod;
