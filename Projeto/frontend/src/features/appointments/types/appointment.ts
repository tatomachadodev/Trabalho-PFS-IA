export type AppointmentStatus = "SCHEDULED" | "COMPLETED" | "CANCELED";

export type AppointmentRelation = {
  id: string;
  name: string;
  active: boolean;
};

export type Appointment = {
  id: string;
  customerId: string;
  employeeId: string;
  date: string;
  time: string;
  service: string;
  status: AppointmentStatus;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
  canceledAt: string | null;
  customer: AppointmentRelation;
  employee: AppointmentRelation;
};

export type AppointmentFormValues = {
  customerId: string;
  employeeId: string;
  date: string;
  time: string;
  service: string;
  status?: AppointmentStatus;
  notes?: string;
};

export const appointmentStatusLabels: Record<AppointmentStatus, string> = {
  SCHEDULED: "Agendado",
  COMPLETED: "Concluído",
  CANCELED: "Cancelado",
};
