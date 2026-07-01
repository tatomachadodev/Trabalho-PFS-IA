export type Customer = {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  birthDate: string | null;
  notes: string | null;
  active: boolean;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
};

export type CustomerFormValues = {
  name: string;
  phone: string;
  email?: string;
  birthDate?: string;
  notes?: string;
};
