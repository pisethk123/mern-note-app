import { useEffect, useState } from "react";
import type { Note } from "../models/Note";
import axiosInstance from "../configs/axiosInstance";
import { AxiosError } from "axios";

const useGetNote = (id?: string) => {
  const [data, setData] = useState<Note>();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<any | null>(null);

  const fetchData = async (noteId: string) => {
    setIsLoading(true);
    try {
      const response = await axiosInstance.get<Note>("/notes/" + noteId);
      setData(response.data);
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

  useEffect(() => {
    if (id) {
      fetchData(id);
    }
  }, [id]);

  return { data, isLoading, error, fetchData };
};

export default useGetNote;
