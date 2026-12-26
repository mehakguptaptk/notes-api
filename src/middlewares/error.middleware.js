const errorHandler = (err, req, res, next) => {
  if (err.name === 'CastError') {
    return res.status(400).json({"message":"Invalid Note Id"})
  }
  if (err.name === 'ValidationError') {
    return res.status(400).json({"message":"Validation Failed"})
  }
  if (err.statusCode) {
    return res.status(err.statusCode).json({"message":err.message})
  }
  console.error(err);
  return res.status(500).json({"message":"Internal Server Error"})
}

export { errorHandler };