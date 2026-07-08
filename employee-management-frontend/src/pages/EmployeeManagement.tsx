import { useEffect, useState } from "react";
import { getAllEmployees } from "../api/employeeApi";
import type { EmployeeResponse } from "../types/employee.types";
import Layout from "../components/Layout";
import RegisterEmployeeModel from "../components/RegisterEmployeeModel";
import EditEmployeeModel from "../components/EditEmployeeModel";

function EmployeeManagement() {
  const [employees, setEmployees] = useState<EmployeeResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingEmployee, setEditingEmployee] =
    useState<EmployeeResponse | null>(null);

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const data = await getAllEmployees();
      setEmployees(data);
    } catch (err) {
      console.error(err);
      setError("Failed to load employees.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <Layout title="Employee Management">
      <div className="flex justify-end mb-4">
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
        >
          + Register Employee
        </button>
      </div>

      {loading ? (
        <p className="text-slate-500">Loading employees...</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 uppercase text-xs">
              <tr>
                <th className="px-4 py-3">Employee ID</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Department</th>
                <th className="px-4 py-3">Designation</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Base Salary</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr
                  key={emp.id}
                  className="border-t border-slate-100 hover:bg-slate-50"
                >
                  <td className="px-4 py-3">{emp.employeeId}</td>
                  <td className="px-4 py-3">
                    {emp.firstName} {emp.lastName}
                  </td>
                  <td className="px-4 py-3">{emp.email}</td>
                  <td className="px-4 py-3">{emp.department}</td>
                  <td className="px-4 py-3">{emp.designation}</td>
                  <td className="px-4 py-3">{emp.role}</td>
                  <td className="px-4 py-3">
                    ₹{emp.baseSalary.toLocaleString()}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => setEditingEmployee(emp)}
                      className="text-blue-600 hover:text-blue-700 text-xs font-medium"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <RegisterEmployeeModel
          onClose={() => setShowModal(false)}
          onSuccess={fetchEmployees}
        />
      )}

      {editingEmployee && (
        <EditEmployeeModel
          employee={editingEmployee}
          onClose={() => setEditingEmployee(null)}
          onSuccess={fetchEmployees}
        />
      )}
    </Layout>
  );
}

export default EmployeeManagement;
