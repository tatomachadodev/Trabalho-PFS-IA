import type { IconType } from "react-icons";
import {
  FiArchive,
  FiBarChart2,
  FiBox,
  FiCalendar,
  FiHome,
  FiScissors,
  FiUsers,
} from "react-icons/fi";

export type NavigationItem = {
  label: string;
  path: string;
  icon: IconType;
};

export const navigationItems: NavigationItem[] = [
  { label: "Dashboard", path: "/", icon: FiHome },
  { label: "Clientes", path: "/customers", icon: FiUsers },
  { label: "Funcionários", path: "/employees", icon: FiScissors },
  { label: "Agendamentos", path: "/appointments", icon: FiCalendar },
  { label: "Produtos", path: "/products", icon: FiBox },
  { label: "Estoque", path: "/stock", icon: FiArchive },
  { label: "Relatórios", path: "/reports", icon: FiBarChart2 },
];
