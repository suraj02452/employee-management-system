import axiosInstance from "./axiosInstance";
import type { AttendanceLogResponse } from "../types/attendance.types";

export const punchIn = async (): Promise<AttendanceLogResponse> => {
  const response = await axiosInstance.post<AttendanceLogResponse>(
    "/attendance/punch-in",
  );
  return response.data;
};

export const punchOut = async (): Promise<AttendanceLogResponse> => {
  const response = await axiosInstance.post<AttendanceLogResponse>(
    "/attendance/punch-out",
  );
  return response.data;
};

export const getMyLogs = async (): Promise<AttendanceLogResponse[]> => {
  const response = await axiosInstance.get<AttendanceLogResponse[]>(
    "/attendance/my-logs",
  );
  return response.data;
};

export const getAllLogs = async (): Promise<AttendanceLogResponse[]> => {
  const response =
    await axiosInstance.get<AttendanceLogResponse[]>("/attendance/all");
  return response.data;
};
