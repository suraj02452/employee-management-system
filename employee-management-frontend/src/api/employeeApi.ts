import axiosInstance from "./axiosInstance";
import type { EmployeeResponse } from "../types/employee.types";

export const getMyProfile = async (): Promise<EmployeeResponse> => {
  const response = await axiosInstance.get<EmployeeResponse>("/employees/me");
  return response.data;
};

export const getAllEmployees = async (): Promise<EmployeeResponse[]> => {
  const response =
    await axiosInstance.get<EmployeeResponse[]>("/employees/all");
  return response.data;
};

export interface EmployeeUpdatePayload {
  firstName?: string;
  lastName?: string;
  department?: string;
  designation?: string;
  baseSalary?: number;
  role?: string;
}

export const updateEmployee = async (
  id: number,
  data: EmployeeUpdatePayload,
): Promise<EmployeeResponse> => {
  const response = await axiosInstance.put<EmployeeResponse>(
    `/employees/${id}`,
    data,
  );
  return response.data;
};
