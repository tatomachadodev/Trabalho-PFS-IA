import { api } from "../../../services/api";
import type { Appointment, AppointmentFormValues } from "../types/appointment";

export async function listAppointments(): Promise<Appointment[]> {
  const response = await api.get<Appointment[]>("/appointments");
  return response.data;
}

export async function createAppointment(data: AppointmentFormValues): Promise<Appointment> {
  const response = await api.post<Appointment>("/appointments", data);
  return response.data;
}

export async function updateAppointment(id: string, data: AppointmentFormValues): Promise<Appointment> {
  const response = await api.put<Appointment>(`/appointments/${id}`, data);
  return response.data;
}

export async function cancelAppointment(id: string): Promise<Appointment> {
  const response = await api.patch<Appointment>(`/appointments/${id}/cancel`);
  return response.data;
}

export async function completeAppointment(id: string): Promise<Appointment> {
  const response = await api.patch<Appointment>(`/appointments/${id}/complete`);
  return response.data;
}

export async function deleteAppointment(id: string): Promise<Appointment> {
  const response = await api.delete<Appointment>(`/appointments/${id}`);
  return response.data;
}
