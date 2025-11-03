import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import DashboardLayout from "./components/DashboardLayout";
import Notfound from "./pages/Notfound";

import Dashboard from "./pages/Dashboard";
import Finances from "./pages/Finances";
import Clients from "./pages/Clients";
import NewCustomerRegistration from "./pages/NewCustomerRegistration";
import EditCustomer from "./pages/EditCustomer";
import { LogoProvider } from "./contexts/LogoContext";

function App() {
  return (
    <LogoProvider>
      <BrowserRouter>
        <Routes>
          {/* Rota pública */}

          {/* Rotas protegidas com layout */}
          <Route path="/" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="clientes" element={<Clients />} />
            <Route path="financeiro" element={<Finances />} />
            <Route path="cadastro" element={<NewCustomerRegistration />} />
            <Route path="editar/:id" element={<EditCustomer />} />
          </Route>

          {/* Rota 404 */}
          <Route path="*" element={<Notfound />} />
        </Routes>
      </BrowserRouter>
    </LogoProvider>
  );
}

export default App;
