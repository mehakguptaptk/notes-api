import { Note } from "../models/note.models.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";

// fun for creating a note
const createNote = async (req, res,next)=>{
  try {
    const  {title,content}=req.body
    // dont pass whole body only pass title and content
    const note = await Note.create({title,content});
    res.status(201).json(new ApiResponse(201,note,"Note created successfully"))
  }
  catch (error) {
    next(error);
  }
}

// fn for getting all notes
const getAllNotes = async(req,res,next)=> {
  // getting whole array of notes
  try {
    const notes = await Note.find();
    return res.status(200).json(new ApiResponse(200,notes,"Notes fetched successfully"));
  }
  catch (error) {
    next(error);
  }
}

// get note by id fn
const getNoteById = async (req, res,next) => {
  const id =(req.params.id)
  try {
    const note = await Note.findById(id);
      if (!note) {
        throw new ApiError(404, "Note not found");
      }
    return res.status(200).json(new ApiResponse(200,note,"Note fetched successfully"));
  }
  catch (error) {
    next(error);
  }
}

// for updating an already existing note
const updateNote = async (req, res,next) => {
  const id = req.params.id
  try {
    const { title, content } = req.body;
    const note = await Note.findByIdAndUpdate(
      id,
      { title, content },
      { returnDocument:'after', runValidators: true }
    ); 
      // notes do not existing
      if (!note) {
        throw new ApiError(404, "Note not found");
      }
    return res.status(200).json(new ApiResponse(200,note,"Note updated successfully"));

  }
  catch (error) {
    next(error);
  }
}

// for deleting a note
const deleteNote = async (req, res,next) => {
  const id = (req.params.id)
  try {
    const note = await Note.findByIdAndDelete(id)
    if (!note) {
      throw new ApiError(404, "Note not found");
    }
    return res.status(200).json(new ApiResponse(200,null,"Successfully deleted"))
  }
  catch (error) {
    next(error);
  }
}

export { createNote };
export { getAllNotes };
export { getNoteById };
export { updateNote };
export { deleteNote };