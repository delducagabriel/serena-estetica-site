type ErrorContext = Record<string, unknown>;

/**
 * Helper simples de relatório de erros no cliente.
 * Em um aplicativo em produção isso seria conectado a um serviço de monitoramento
 * (Sentry, LogRocket, Bugsnag etc.). Para este projeto de portfólio,
 * apenas registros no console para não depender de serviços externos.
 */
export function reportError(error: unknown, context: ErrorContext = {}) {
  if (typeof window === "undefined") return;
  console.error("[app error]", error, context);
}
