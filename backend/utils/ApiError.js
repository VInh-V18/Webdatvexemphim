// Custom error class carrying an HTTP status code, used across
// controllers so the central error middleware can format responses consistently.
class ApiError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
  }
}

module.exports = ApiError;
