import { useState } from "react";
import type { Note } from "../models/Note";
import { AxiosError } from "axios";
import axiosInstance from "../configs/axiosInstance";

export interface IUpdateNote {
  title: string;
  text?: string;
}

const useUpdateNote = () => {
  const [data, setData] = useState<Note>();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<any | null>(null);

  const updateNote = async (id: string, note: IUpdateNote) => {
    setIsLoading(true);
    try {
      const response = await axiosInstance.put<Note>(
        "/notes/update_note/" + id,
        note,
      );
      setData(response.data);
      return response.data;
    } catch (error) {
      if (error instanceof AxiosError) {
        setError(error.response?.data);
      } else {
        setError({ message: "An error occurred!" });
      }
    } finally {
      setIsLoading(false);
    }
  };
  return { data, isLoading, error, updateNote };
};

export default useUpdateNote;
