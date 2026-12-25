function validateNotes(title,content) {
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
    return res.status(400).json({
      "message":"invalid note"
    })
  }
  next()
}

export { validateNotesMiddleware };