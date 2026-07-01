export type EmployeeRole = "ADMINISTRATOR" | "BARBER" | "ASSISTANT";

export type Employee = {
  id: string;
  name: string;
  phone: string | null;
  email: string | null;
  role: EmployeeRole;
  active: boolean;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
};

export type EmployeeFormValues = {
  name: string;
  phone?: string;
  email?: string;
  role: EmployeeRole;
  active?: boolean;
};

export const employeeRoleLabels: Record<EmployeeRole, string> = {
  ADMINISTRATOR: "Administrador",
  BARBER: "Barbeiro",
  ASSISTANT: "Assistente",
};
