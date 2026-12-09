export class NotFoundError extends Error {
  constructor(status, message) {
    (super(), (this.status = status));
    this.message = message;
  }
}

export class InternalServerError extends Error {
  constructor(status, message) {
    (super(), (this.status = status));
    this.message = message;
  }
}

export class ConfilictError extends Error {
  constructor(status, message) {
    (super(), (this.status = status));
    this.message = message;
  }
}

export class BadRequestError extends Error {
  constructor(status, message) {
    (super(), (this.status = status));
    this.message = message;
  }
}

export class ForbiddenError extends Error {
  constructor(status, message) {
    (super(), (this.status = status));
    this.message = message;
  }
}

export class UnauthorizationError extends Error {
  constructor(status, message) {
    (super(), (this.status = status));
    this.message = message;
  }
}

export class UnsupportedMediaTypeError extends Error {
  constructor(status, message) {
    (super(), (this.status = status));
    this.message = message;
  }
}

export class TokenExpiredError extends Error {
  constructor(status, message) {
    (super(), (this.status = status));
    this.message = message;
  }
}


