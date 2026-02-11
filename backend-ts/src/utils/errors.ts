export interface ErrorCause {
  status?: number;
  message?: string;
  type?: string;
  code?: string | null;
  requestId?: string | null;
  stack?: string;
  [key: string]: unknown;
}

export class HTTPError extends Error {
  constructor(
    public readonly statusCode: number,
    public readonly message: string,
    public readonly code: string,
    public readonly details?: unknown,
    public readonly cause?: ErrorCause,
  ) {
    super(message);
    this.name = 'HTTPError';
    Error.captureStackTrace(this, this.constructor);
  }

  toJSON() {
    const json: {
      code: string;
      message: string;
      details?: unknown;
    } = {
      code: this.code,
      message: this.message,
    };

    if (this.details !== undefined) {
      json.details = this.details;
    }

    return json;
  }
}
