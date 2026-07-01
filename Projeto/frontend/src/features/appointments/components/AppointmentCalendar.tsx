import { format, getDay, parse, startOfWeek } from "date-fns";
import { ptBR } from "date-fns/locale/pt-BR";
import { Calendar, dateFnsLocalizer, type EventProps, type View } from "react-big-calendar";

import type { Appointment, AppointmentStatus } from "../types/appointment";
import { appointmentStatusLabels } from "../types/appointment";
import "react-big-calendar/lib/css/react-big-calendar.css";

type CalendarEvent = {
  id: string;
  title: string;
  start: Date;
  end: Date;
  resource: {
    appointment: Appointment;
    status: AppointmentStatus;
  };
};

type AppointmentCalendarProps = {
  appointments: Appointment[];
  onSelectAppointment: (appointment: Appointment) => void;
};

const locales = { "pt-BR": ptBR };

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: () => startOfWeek(new Date(), { weekStartsOn: 0 }),
  getDay,
  locales,
});

const messages = {
  today: "Hoje",
  previous: "Anterior",
  next: "Próximo",
  month: "Mês",
  week: "Semana",
  day: "Dia",
  agenda: "Agenda",
  date: "Data",
  time: "Horário",
  event: "Agendamento",
  noEventsInRange: "Nenhum agendamento neste período.",
};

const eventClasses: Record<AppointmentStatus, string> = {
  SCHEDULED: "border-blue-500 bg-blue-100 text-blue-950 dark:bg-blue-950 dark:text-blue-100",
  COMPLETED: "border-emerald-500 bg-emerald-100 text-emerald-950 dark:bg-emerald-950 dark:text-emerald-100",
  CANCELED: "border-red-500 bg-red-100 text-red-950 dark:bg-red-950 dark:text-red-100",
};

function toCalendarDate(date: string, time: string): Date {
  return new Date(`${date.slice(0, 10)}T${time}:00`);
}

function mapAppointmentToEvent(appointment: Appointment): CalendarEvent {
  const start = toCalendarDate(appointment.date, appointment.time);
  const end = new Date(start.getTime() + 60 * 60 * 1000);

  return {
    id: appointment.id,
    title: `${appointment.customer.name} - ${appointment.service}`,
    start,
    end,
    resource: { appointment, status: appointment.status },
  };
}

function AppointmentEvent({ event }: EventProps<CalendarEvent>): JSX.Element {
  return (
    <div className="leading-tight">
      <p className="truncate font-semibold">{event.title}</p>
      <p className="truncate text-xs">{appointmentStatusLabels[event.resource.status]}</p>
    </div>
  );
}

export function AppointmentCalendar({ appointments, onSelectAppointment }: AppointmentCalendarProps): JSX.Element {
  const events = appointments.map(mapAppointmentToEvent);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-3 flex flex-wrap gap-2 text-xs">
        {Object.entries(appointmentStatusLabels).map(([status, label]) => (
          <span key={status} className={`rounded-full border px-2 py-1 ${eventClasses[status as AppointmentStatus]}`}>
            {label}
          </span>
        ))}
      </div>
      <Calendar<CalendarEvent>
        localizer={localizer}
        culture="pt-BR"
        events={events}
        startAccessor="start"
        endAccessor="end"
        messages={messages}
        views={["month", "week", "day"]}
        defaultView={"week" as View}
        style={{ minHeight: 620 }}
        components={{ event: AppointmentEvent }}
        eventPropGetter={(event) => ({ className: `border-l-4 ${eventClasses[event.resource.status]}` })}
        onSelectEvent={(event) => onSelectAppointment(event.resource.appointment)}
      />
    </div>
  );
}
