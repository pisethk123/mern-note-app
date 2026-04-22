import { useEffect, useState } from "react";
import type { Note } from "../models/Note";
import axiosInstance from "../configs/axiosInstance";
import { AxiosError } from "axios";

const useGetNotes = () => {
  const [data, setData] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<any | null>(null);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const response = await axiosInstance.get<Note[]>("/notes");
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
    fetchData();
  }, []);

  return { data, isLoading, error, fetchData };
};

export default useGetNotes;
