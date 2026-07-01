import { Link } from "react-router-dom";

import { EmptyState } from "../components/feedback/EmptyState";
import { PageHeader } from "../components/layout/PageHeader";
import { Button } from "../components/ui/Button";

export function NotFoundPage(): JSX.Element {
  return (
    <>
      <PageHeader title="Página não encontrada" description="O endereço informado não corresponde a uma tela do sistema." />
      <EmptyState
        title="Rota inválida."
        description="Volte para o dashboard para continuar usando o sistema."
        action={
          <Link to="/">
            <Button type="button">Ir para o dashboard</Button>
          </Link>
        }
      />
    </>
  );
}
