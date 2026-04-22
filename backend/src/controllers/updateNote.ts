import type { RequestHandler } from "express";
import catchError from "../utils/catchError.ts";
import Note from "../models/Note.ts";

interface UpdateNoteParams {
  id: string;
}

interface UpdateNoteBody {
  title?: string;
  text?: string;
}

const updateNote: RequestHandler<
  UpdateNoteParams,
  unknown,
  UpdateNoteBody,
  unknown
> = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, text } = req.body;

    if (!title) return res.status(400).json({ message: "Title is required!" });

    const note = await Note.findOne({ _id: id });

    if (!note) return res.status(400).json({ message: "Note not found!" });

    if (title) note.title = title;
    if (text) note.text = text;

    await note.save();

    res.json(note);
  } catch (error) {
    catchError(res, error);
  }
};

export default updateNote;
