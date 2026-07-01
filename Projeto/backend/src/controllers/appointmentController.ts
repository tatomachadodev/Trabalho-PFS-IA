import type { Request, Response } from "express";

import * as appointmentService from "../services/appointmentService";
import type { ListAppointmentsQuery } from "../validators/appointmentValidator";

export async function listAppointments(request: Request, response: Response): Promise<Response> {
  const appointments = await appointmentService.listAppointments(request.query as ListAppointmentsQuery);
  return response.status(200).json(appointments);
}

export async function getAppointment(request: Request, response: Response): Promise<Response> {
  const { id } = request.params as { id: string };
  const appointment = await appointmentService.getAppointment(id);
  return response.status(200).json(appointment);
}

export async function createAppointment(request: Request, response: Response): Promise<Response> {
  const appointment = await appointmentService.createAppointment(request.body);
  return response.status(201).json(appointment);
}

export async function updateAppointment(request: Request, response: Response): Promise<Response> {
  const { id } = request.params as { id: string };
  const appointment = await appointmentService.updateAppointment(id, request.body);
  return response.status(200).json(appointment);
}

export async function cancelAppointment(request: Request, response: Response): Promise<Response> {
  const { id } = request.params as { id: string };
  const appointment = await appointmentService.cancelAppointment(id);
  return response.status(200).json(appointment);
}

export async function completeAppointment(request: Request, response: Response): Promise<Response> {
  const { id } = request.params as { id: string };
  const appointment = await appointmentService.completeAppointment(id);
  return response.status(200).json(appointment);
}

export async function deleteAppointment(request: Request, response: Response): Promise<Response> {
  const { id } = request.params as { id: string };
  const appointment = await appointmentService.deleteAppointment(id);
  return response.status(200).json(appointment);
}
