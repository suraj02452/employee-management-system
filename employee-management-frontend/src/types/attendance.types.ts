export interface AttendanceLogResponse {
  id: number;
  employeeId: string;
  employeeName: string;
  punchInTime: string;
  punchOutTime: string | null;
  status: "PUNCHED_IN" | "PUNCHED_OUT";
}
