const Loading = () => (
  <div className="fixed inset-0 bg-black/20 z-50 flex flex-col items-center justify-center gap-4">
    <h1 className="text-white text-xl font-semibold">Carregando dados...</h1>
    <div className="w-20 h-20 border-5 border-t-cyan-500 border-gray-200 rounded-full animate-spin"></div>
  </div>
);

export default Loading;
