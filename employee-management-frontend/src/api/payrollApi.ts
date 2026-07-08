import axiosInstance from "./axiosInstance";
import type { PayrollRecordResponse } from "../types/payroll.types";

export const generatePayroll = async (
  month: number,
  year: number,
): Promise<{ message: string; records: PayrollRecordResponse[] }> => {
  const response = await axiosInstance.post(
    `/payroll/generate?month=${month}&year=${year}`,
  );
  return response.data;
};

export const getMyPayrollHistory = async (): Promise<
  PayrollRecordResponse[]
> => {
  const response = await axiosInstance.get<PayrollRecordResponse[]>(
    "/payroll/my-history",
  );
  return response.data;
};

export const getPayrollForMonth = async (
  month: number,
  year: number,
): Promise<PayrollRecordResponse[]> => {
  const response = await axiosInstance.get<PayrollRecordResponse[]>(
    `/payroll/month?month=${month}&year=${year}`,
  );
  return response.data;
};
