import { Note } from "../models/note.models.js";

// fun for creating a note
const createNote = async (req, res)=>{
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
}

// fn for getting all notes
const getAllNotes = async(req,res)=> {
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
}

// get note by id fn
const getNoteById = async (req, res) => {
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
}

// for updating an already existing note
const updateNote = async (req, res) => {
  const id = req.params.id
  try {
    const { title, content } = req.body;
    const note = await Note.findByIdAndUpdate(
      id,
      { title, content },
      { returnDocument:'after', runValidators: true }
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
}

// for deleting a note
const deleteNote = async (req, res) => {
  const id = (req.params.id)
  try {
    const note = await Note.findByIdAndDelete(id)
    if (!note) {
      return res.status(404).json({ "message": "Note not found" })
    }
    return res.status(200).json({ "message": "Note Successfully Deleted" })
  }
  catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ message: error.message })
    }
    console.error(error);
    return res.status(500).json({ "message": "Internal Server Error" })
  }
}

export { createNote };
export { getAllNotes };
export { getNoteById };
export { updateNote };
export { deleteNote };