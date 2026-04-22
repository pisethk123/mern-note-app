import { AxiosError } from "axios";
import { useState } from "react";
import { type Note } from "../models/Note";
import axiosInstance from "../configs/axiosInstance";

const useDeleteNote = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<any | null>(null);

  const deleteNote = async (id: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await axiosInstance.delete<Note>("/notes/" + id);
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
  return { isLoading, error, deleteNote };
};

export default useDeleteNote;
