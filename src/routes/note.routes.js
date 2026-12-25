import { Router } from "express";
import { Note } from "../models/note.models.js";
import { validateNotesMiddleware } from "../middlewares/validateNote.middleware.js";
import { getAllNotes } from "../controllers/note.controller.js";
import { createNote } from "../controllers/note.controller.js";
import { getNoteById } from "../controllers/note.controller.js";
import { updateNote } from "../controllers/note.controller.js";
import { deleteNote } from "../controllers/note.controller.js";

const router = Router();

// putting notes call
router.post('/', validateNotesMiddleware, createNote);

// getting all notes call goes to controller
router.get('/', getAllNotes);

// getting notes with specific id call
router.get('/:id', getNoteById);

// updating already existing notes call
// we need validateNotesMiddleware here bcz findAndUpdateById do not validate like findById did
router.put('/:id', validateNotesMiddleware, updateNote);

// deleting the note call
router.delete('/:id', deleteNote);

export default router;