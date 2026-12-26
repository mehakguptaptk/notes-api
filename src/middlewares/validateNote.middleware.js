import { ApiError } from "../utils/ApiError.js";
function validateNotes(title, content) {
  if (typeof (title) !== "string" ||
    typeof (content) !== "string" ||
    (!title.trim())
    || (!content.trim())) {
    return false
  }
    return true
}

function validateNotesMiddleware(req, res, next) {
  if (!validateNotes(req.body.title, req.body.content)) {
    return next(new ApiError(400, "Invalid note data"));
  }
  next();
}

export { validateNotesMiddleware };