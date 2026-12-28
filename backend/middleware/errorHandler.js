export function errorHandler(error, req, res, next) {
  console.error(error.message);
  const status =
    error.code === 11000
      ? 409
      : error.name === "DocumentNotFoundError"
        ? 404
        : ["ValidationError", "CastError", "MulterError"].includes(error.name)
          ? 400
          : 500;

  res.status(status).json({
    error:
      error.code === 11000
        ? "Already exists"
        : error.name === "ValidationError"
          ? error.message
          : "Request failed",
  });
}
