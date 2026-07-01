import bcrypt from "bcrypt";
import jwt, { type SignOptions } from "jsonwebtoken";
import { UserRole } from "@prisma/client";

import { env } from "../config/env";
import { AppError } from "../errors/AppError";
import * as authRepository from "../repositories/authRepository";
import type { BootstrapInput, LoginInput } from "../validators/authValidator";

type AuthPayload = {
  sub: string;
  role: UserRole;
};

function sanitizeUser(user: authRepository.SafeUser) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    active: user.active,
  };
}

function signToken(payload: AuthPayload): string {
  const options: SignOptions = { expiresIn: env.JWT_EXPIRES_IN as SignOptions["expiresIn"] };
  return jwt.sign(payload, env.JWT_SECRET, options);
}

export async function bootstrapStatus() {
  const administratorCount = await authRepository.countAdministrators();
  return { bootstrapRequired: administratorCount === 0 };
}

export async function bootstrap(data: BootstrapInput) {
  const administratorCount = await authRepository.countAdministrators();

  if (administratorCount > 0) {
    throw new AppError("O administrador inicial já foi criado.", 409);
  }

  const existingUser = await authRepository.findUserByEmail(data.email);

  if (existingUser) {
    throw new AppError("E-mail já cadastrado.", 409);
  }

  const passwordHash = await bcrypt.hash(data.password, 12);
  const user = await authRepository.createUser({
    name: data.name,
    email: data.email,
    passwordHash,
    role: UserRole.ADMIN,
  });

  return { user: sanitizeUser(user) };
}

export async function login(data: LoginInput) {
  const user = await authRepository.findUserByEmail(data.email);

  if (!user || !user.active) {
    throw new AppError("E-mail ou senha inválidos.", 401);
  }

  const passwordMatches = await bcrypt.compare(data.password, user.passwordHash);

  if (!passwordMatches) {
    throw new AppError("E-mail ou senha inválidos.", 401);
  }

  const token = signToken({ sub: user.id, role: user.role });

  return {
    token,
    user: sanitizeUser(user),
  };
}

export async function me(token?: string) {
  if (!token) {
    throw new AppError("Autenticação necessária.", 401);
  }

  try {
    const payload = jwt.verify(token, env.JWT_SECRET) as AuthPayload;
    const user = await authRepository.findSafeUserById(payload.sub);

    if (!user || !user.active) {
      throw new AppError("Usuário não encontrado.", 401);
    }

    return { user: sanitizeUser(user) };
  } catch (error) {
    if (error instanceof AppError) {
      throw error;
    }

    throw new AppError("Sessão inválida ou expirada.", 401);
  }
}

export async function logout() {
  return { message: "Logout realizado." };
}
