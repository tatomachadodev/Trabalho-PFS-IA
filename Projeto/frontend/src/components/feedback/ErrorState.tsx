import type { ReactNode } from "react";
import { FiAlertTriangle } from "react-icons/fi";

import { Card } from "../ui/Card";

type ErrorStateProps = {
  title?: string;
  description?: string;
  action?: ReactNode;
};

export function ErrorState({ title = "Erro ao carregar dados.", description = "Tente novamente em instantes.", action }: ErrorStateProps): JSX.Element {
  return (
    <Card className="border-red-200 bg-red-50 text-center dark:border-red-900 dark:bg-red-950/30">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-300">
        <FiAlertTriangle className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="text-base font-semibold text-red-900 dark:text-red-100">{title}</h3>
      <p className="mt-2 text-sm text-red-700 dark:text-red-200">{description}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </Card>
  );
}
