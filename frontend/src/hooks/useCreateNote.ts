import { AxiosError } from "axios";
import { useState } from "react";
import type { Note } from "../models/Note";
import axiosInstance from "../configs/axiosInstance";

export interface NoteInput {
  title: string;
  text?: string;
}

const useCreateNote = () => {
  const [data, setData] = useState<Note>();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<any | null>(null);

  const createNote = async (newNote: NoteInput) => {
    setIsLoading(true);
    try {
      const response = await axiosInstance.post<Note>(
        "/notes/create_note",
        newNote,
      );
      setData(response.data);
      return response.data;
    } catch (error) {
      if (error instanceof AxiosError) {
        setError(error.response?.data);
      } else {
        setError({ message: "An unexpected error occurred!" });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return { data, isLoading, error, createNote };
};

export default useCreateNote;
