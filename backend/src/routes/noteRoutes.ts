import express from "express";
import getNotes from "../controllers/getNotes.ts";
import createNote from "../controllers/createNote.ts";
import getNote from "../controllers/getNote.ts";
import updateNote from "../controllers/updateNote.ts";
import deleteNote from "../controllers/deleteNote.ts";

const router = express.Router();

router.get("/", getNotes);
router.get("/:id", getNote);
router.post("/create_note", createNote);
router.put("/update_note/:id", updateNote);
router.delete("/:id", deleteNote);

export default router;
