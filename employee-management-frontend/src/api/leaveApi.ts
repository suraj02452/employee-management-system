import axiosInstance from "./axiosInstance";
import type {
  LeaveRequestResponse,
  LeaveRequestSubmission,
} from "../types/leave.types";

export const submitLeaveRequest = async (
  data: LeaveRequestSubmission,
): Promise<LeaveRequestResponse> => {
  const response = await axiosInstance.post<LeaveRequestResponse>(
    "/leave/submit",
    data,
  );
  return response.data;
};

export const cancelLeaveRequest = async (id: number): Promise<void> => {
  await axiosInstance.delete(`/leave/cancel/${id}`);
};

export const getMyLeaveRequests = async (): Promise<LeaveRequestResponse[]> => {
  const response =
    await axiosInstance.get<LeaveRequestResponse[]>("/leave/my-requests");
  return response.data;
};

export const getAllLeaveRequests = async (): Promise<
  LeaveRequestResponse[]
> => {
  const response =
    await axiosInstance.get<LeaveRequestResponse[]>("/leave/all");
  return response.data;
};

export const approveLeaveRequest = async (
  id: number,
): Promise<LeaveRequestResponse> => {
  const response = await axiosInstance.put<LeaveRequestResponse>(
    `/leave/approve/${id}`,
  );
  return response.data;
};

export const rejectLeaveRequest = async (
  id: number,
): Promise<LeaveRequestResponse> => {
  const response = await axiosInstance.put<LeaveRequestResponse>(
    `/leave/reject/${id}`,
  );
  return response.data;
};

export const getPendingLeaveRequests = async (): Promise<
  LeaveRequestResponse[]
> => {
  const response =
    await axiosInstance.get<LeaveRequestResponse[]>("/leave/pending");
  return response.data;
};
