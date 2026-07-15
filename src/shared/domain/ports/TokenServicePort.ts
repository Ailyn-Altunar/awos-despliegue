// Contrato para el servicio de tokens
export interface TokenServicePort {
  firmar(payload: Record<string, unknown>): string;
  verificar(token: string): Record<string, unknown> | null;
}
