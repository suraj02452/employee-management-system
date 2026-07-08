export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  email: string;
  role: string;
  message: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  role: string;
  employeeId: string;
  firstName: string;
  lastName: string;
  department: string;
  designation: string;
  baseSalary: number;
}
