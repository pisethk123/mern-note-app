import type { RequestHandler } from "express";
import Note from "../models/Note.ts";
import catchError from "../utils/catchError.ts";

interface CreateNoteBody {
  title?: string;
  text?: string;
}

const createNote: RequestHandler<
  unknown,
  unknown,
  CreateNoteBody,
  unknown
> = async (req, res) => {
  try {
    const { title, text } = req.body;

    if (!title) return res.status(400).json({ message: "Title is required!" });

    const newNote = new Note({ title, text });
    await newNote.save();

    res.status(201).json(newNote);
  } catch (error) {
    catchError(res, error);
  }
};

export default createNote;
