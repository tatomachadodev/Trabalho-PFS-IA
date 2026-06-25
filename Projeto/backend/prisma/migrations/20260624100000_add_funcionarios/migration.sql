CREATE TABLE "funcionarios" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "telefone" TEXT NOT NULL,
    "email" TEXT,
    "cargo" TEXT NOT NULL,
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "funcionarios_pkey" PRIMARY KEY ("id")
);

ALTER TABLE "agendamentos"
ADD COLUMN "funcionarioId" TEXT;

ALTER TABLE "agendamentos"
ADD CONSTRAINT "agendamentos_funcionarioId_fkey"
FOREIGN KEY ("funcionarioId") REFERENCES "funcionarios"("id")
ON DELETE SET NULL ON UPDATE CASCADE;
