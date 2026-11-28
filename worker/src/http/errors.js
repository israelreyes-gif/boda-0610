// Error con código HTTP para responder de forma controlada.
export class HttpError extends Error {
  constructor(mensaje, status = 400) {
    super(mensaje);
    this.status = status;
  }
}
