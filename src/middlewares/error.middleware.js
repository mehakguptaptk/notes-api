import { ApiResponse } from "../utils/ApiResponse.js";
const errorHandler = (err, req, res, next) => {
  if (err.name === 'CastError') {
    return res.status(400).json(new ApiResponse(400, null, "Invalid note id"));
  }
  if (err.name === 'ValidationError') {
    return res.status(400).json(new ApiResponse(400, null, "Validation Failed"));
  }
  if (err.statusCode) {
    return res.status(err.statusCode).json(new ApiResponse(err.statusCode, null, err.message));
  }
  console.error(err);
  return res.status(500).json(new ApiResponse(500, null, "Internal Server Error"));
}

export { errorHandler };