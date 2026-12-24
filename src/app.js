import express from "express"
import { Note } from "./models/note.models.js"
const app = express()

app.use(express.json())

function validateNotes(title,content) {
  if (typeof (title) !== "string" ||
    typeof (content) !== "string" ||
    (!title.trim())
    || (!content.trim())) {
    return false
  }
    return true
}

// middleware
function validateNotesMiddleware(req, res, next) {
  if (!validateNotes(req.body.title, req.body.content)) {
    return res.status(400).json({
      "message":"invalid note"
    })
  }
  next()
}

// checking api
app.get('/health', (req, res) => {
// to send json
  res.json({
    "status": "ok",
    "message": "API is healthy"});
})

// putting notes
app.post('/notes', validateNotesMiddleware, async (req, res) => {
  try {
    const  {title,content}=req.body
    // dont pass whole body only pass title and content
    const note = await Note.create({title,content});
    res.status(201).json(note)
  }
  catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    if (error.name === 'MongoNetworkError') {
      return res.status(503).json({ message: 'Database unavailable' });
    }
    console.error(error);
    res.status(500).json({ "message": "Internal Server Error" });
  }
 
});

// getting notes
app.get('/notes', async (req, res) => {
  // getting whole array of notes
  try {
    const notes = await Note.find();
    return res.status(200).json(notes)
  }
  catch (error) {
    console.error(error)
    return res.status(500).json({
      "message": "Internal Server Error"
    });
  }
});

// getting notes with specific id
app.get('/notes/:id', async(req, res) => {
  const id =(req.params.id)
  try {
    const note = await Note.findById(id);
    if (!note) {
      return res.status(404).json({"message":"Note not found"})
    }
    return res.status(200).json(note);
  }
  catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ message: error.message })
    }
    else {
      return res.status(500).json({"message":"Internal Server Error"})
    }
  }
})

// updating already existing notes
// we need validateNotesMiddleware here bcz findAndUpdateById do not validate like findById did
app.put('/notes/:id', validateNotesMiddleware, async (req, res) => {
  const id = req.params.id
  try {
    const { title, content } = req.body;
    const note = await Note.findByIdAndUpdate(
      id,
      { title, content },
      { new: true, runValidators: true }
    ); 
    if (!note) {
      // notes do not existing
      // chianing
      return res.status(404).json({
        "message": "note do not exist"
      })
    }
    return res.status(200).json(note);

  }
  catch (error) {
    if (error.name === 'ValidationError' || error.name==='CastError') {
      return res.status(400).json({ message: error.message });
    }
    console.error(error);
    return res.status(500).json({
      "message":"Internal Server CastError"
    })
  }
})

// to delete a note from an array
app.delete('/notes/:id', async(req, res) => {
  const id = (req.params.id)
  try {
    const note = await Note.findByIdAndDelete(id)
    if (!note) {
      return res.status(404).json({"message":"Note not found"})
    }
    return res.status(200).json({"message":"Note Successfully Deleted"})
  }
  catch(error) {
    if (error.name === 'CastError') {
      return res.status(400).json({message:error.message})
    }
    console.error(error);
    return res.status(500).json({"message":"Internal Server Error"})
  }
})

export{app}

