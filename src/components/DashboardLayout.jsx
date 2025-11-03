import { NavLink, Outlet } from "react-router-dom";
import { useState } from "react";
import ToogleDarkMode from "./ToogleDarkMode";
import UploadLogo from "./UploadLogo";
import { LogoContext } from "../contexts/LogoContext";

import {
  LayoutDashboard,
  Users,
  DollarSign,
  ChevronRight,
  Menu,
  Dumbbell,
} from "lucide-react";
import { useContext } from "react";

const navLinks = [
  { link: "Painel", to: "/", icon: <LayoutDashboard size={20} /> },
  { link: "Clientes", to: "/clientes", icon: <Users size={20} /> },
  { link: "Financeiro", to: "/financeiro", icon: <DollarSign size={20} /> },
];

const DashboardLayout = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isOpenInput, setIsOpenInput] = useState(false);
  const { logo } = useContext(LogoContext);

  return (
    <div className="min-h-screen">
      <aside className=" p-4 text-white  bg-gray-900  hidden md:flex fixed top-0 left-0 w-64 h-screen   flex-col  justify-start pt-6 gap-4  z-50 shadow-[5px_0_10px_-8px_rgba(0,0,0,0.3)] border-r border-pink-600/30">
        <div className="text-xl flex items-center justify-center gap-2 font-bold w-full  border-b border-gray-400/40  pb-4">
          <div>
            <img
              className="w-15 h-15 rounded-full object-cover"
              src={logo}
              alt="Logo"
              title="Mudar logo?"
              onClick={() => setIsOpenInput(!isOpenInput)}
            />
            {isOpenInput && (
              <UploadLogo
                fecharInput={() => {
                  setIsOpenInput(!isOpenInput);
                }}
              />
            )}
          </div>

          <ToogleDarkMode />
        </div>
        <nav className="flex flex-col w-full gap-2">
          {navLinks.map((item, index) => (
            <NavLink
              key={index}
              to={item.to}
              className="w-full px-3 py-2 flex items-center font-semibold justify-between rounded-lg hover:bg-pink-400/30 transition-all duration-300 "
            >
              <div className="flex items-center gap-4">
                {item.icon}
                <span>{item.link}</span>
              </div>
              <div className="active-icon rounded-lg p-2">
                <ChevronRight />
              </div>
            </NavLink>
          ))}
        </nav>
      </aside>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      <aside
        className={`fixed top-0 left-0 h-screen text-white  bg-[#008c8c] dark:bg-[#0d3a49] flex flex-col z-50 overflow-hidden transition-all duration-300 md:hidden ${
          isOpen ? "w-58" : "w-0"
        }`}
      >
        <div className="flex justify-between p-4">
          <ToogleDarkMode />
          <button
            onClick={() => setIsOpen(false)}
            className="text-xl font-bold"
          >
            ✕
          </button>
        </div>
        <nav className="flex flex-col w-full gap-2 mt-4">
          {navLinks.map((item, index) => (
            <NavLink
              key={index}
              to={item.to}
              onClick={() => setIsOpen(false)}
              className="flex w-full p-2 items-center justify-between hover:bg-amber-300 "
            >
              <div className="flex items-center gap-4">
                {item.icon}
                <span>{item.link}</span>
              </div>
              <div className="active-icon rounded-lg p-2">
                <ChevronRight />
              </div>
            </NavLink>
          ))}
        </nav>
      </aside>

      <header className="md:hidden w-full fixed top-0 right-0 h-18 p-6 text-white  bg-[#008c8c] dark:bg-[#0d3a49] flex justify-between items-center z-20 shadow-lg shadow-black/20 dark:shadow-cyan-800/20">
        <div className="text-xl flex items-center gap-2 font-bold w-full">
          <div className="bg-[#53d0fb] text-gray-800 p-2 rounded-lg">
            <Dumbbell size={22} strokeWidth={2} />
          </div>
          <span>GymPro</span>
        </div>
        {!isOpen && (
          <button className=" text-2xl" onClick={() => setIsOpen(true)}>
            <Menu size={32} strokeWidth={3} />
          </button>
        )}
      </header>

      <main className="flex-1 md:pl-64 mt-18 md:mt-0  min-h-screen overflow-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
