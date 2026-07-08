export interface PayrollRecordResponse {
  id: number;
  employeeId: string;
  employeeName: string;
  month: number;
  year: number;
  basicSalary: number;
  taxDeduction: number;
  netSalary: number;
  generatedDate: string;
}
