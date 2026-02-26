export class HttpError extends Error {
  constructor(public statusCode: number, message: string, public errorCode?: string) {
    super(message);
    this.name = 'HttpError';
  }
}

export class NotFoundError extends HttpError {
  constructor(message: string = 'Resource not found', errorCode?: string) {
    super(404, message, errorCode);
    this.name = 'NotFoundError';
  }
}

export class BadRequestError extends HttpError {
  constructor(message: string = 'Bad request', errorCode?: string, public details?: any) {
    super(400, message, errorCode);
    this.name = 'BadRequestError';
  }
}

export class InternalServerError extends HttpError {
  constructor(message: string = 'Internal server error', errorCode?: string) {
    super(500, message, errorCode);
    this.name = 'InternalServerError';
  }
}
