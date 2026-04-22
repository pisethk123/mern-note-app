import type { RequestHandler } from "express";
import catchError from "../utils/catchError.ts";
import Note from "../models/Note.ts";

interface DeleteNoteParam {
  id: string;
}

const deleteNote: RequestHandler<
  DeleteNoteParam,
  unknown,
  unknown,
  unknown
> = async (req, res) => {
  try {
    const { id } = req.params;

    const deleteNote = await Note.findOneAndDelete({ _id: id });

    res.json(deleteNote);
  } catch (error) {
    catchError(res, error);
  }
};

export default deleteNote;
