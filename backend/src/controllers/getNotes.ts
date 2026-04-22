import type { RequestHandler } from "express";
import Note from "../models/Note.ts";
import catchError from "../utils/catchError.ts";

const getNotes: RequestHandler = async (req, res) => {
  try {
    const notes = await Note.find().exec();

    res.json(notes);
  } catch (error) {
    catchError(res, error);
  }
};

export default getNotes;
