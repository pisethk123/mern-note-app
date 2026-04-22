import type { RequestHandler } from "express";
import Note from "../models/Note.ts";
import catchError from "../utils/catchError.ts";

interface GetNoteParams {
  id: string;
}

const getNote: RequestHandler<
  GetNoteParams,
  unknown,
  unknown,
  unknown
> = async (req, res) => {
  try {
    const { id } = req.params;

    const note = await Note.findOne({ _id: id }).exec();

    if (!note) return res.status(400).json({ message: "Note not found" });

    res.json(note);
  } catch (error) {
    catchError(res, error);
  }
};

export default getNote;
