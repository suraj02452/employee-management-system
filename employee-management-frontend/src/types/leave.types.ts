export interface LeaveRequestResponse {
  id: number;
  employeeId: string;
  employeeName: string;
  startDate: string;
  endDate: string;
  reason: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  requestedAt: string | null;
}

export interface LeaveRequestSubmission {
  startDate: string;
  endDate: string;
  reason: string;
}
