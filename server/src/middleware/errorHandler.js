export function notFound(_req, res, _next) {
  res.status(404).json({ message: "Route not found." });
}

export function errorHandler(err, _req, res, _next) {
  if (err.name === "ValidationError") {
    const details = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ message: "Validation failed.", details });
  }

  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern || {})[0] || "field";
    return res.status(409).json({ message: `${field} is already in use.` });
  }

  if (err.name === "CastError") {
    return res.status(400).json({ message: "Invalid identifier." });
  }

  const status = err.status || 500;
  const message =
    status === 500 ? "Something went wrong on the server." : err.message;

  if (status === 500) {
    console.error(err);
  }

  res.status(status).json({ message, details: err.details });
}
