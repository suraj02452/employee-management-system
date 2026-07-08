{
  /*import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { generatePayroll, getMyPayrollHistory } from "../api/payrollApi";
import type { PayrollRecordResponse } from "../types/payroll.types";
import Layout from "../components/Layout";

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function Payroll() {
  const { role } = useAuth();
  const isAdmin = role === "ROLE_ADMIN";

  const [records, setRecords] = useState<PayrollRecordResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [generating, setGenerating] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const data = await getMyPayrollHistory();
      setRecords(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleGenerate = async () => {
    setError("");
    setMessage("");
    setGenerating(true);
    try {
      const result = await generatePayroll(selectedMonth, selectedYear);
      setMessage(result.message);
      await fetchHistory();
    } catch (err) {
      if (axios.isAxiosError(err) && err.response) {
        setError(err.response.data.error || "Failed to generate payroll");
      } else {
        setError("Something went wrong.");
      }
    } finally {
      setGenerating(false);
    }
  };

  return (
    <Layout title="Payroll">
      {isAdmin && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 mb-6">
          <h3 className="text-sm font-semibold text-slate-800 mb-4 flex items-center gap-2">
            💵 Payroll Engine
          </h3>
          <div className="flex items-end gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">
                Target Month
              </label>
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(Number(e.target.value))}
                className="px-3 py-2 border border-slate-300 rounded-lg text-sm min-w-[140px]"
              >
                {monthNames.map((name, index) => (
                  <option key={name} value={index + 1}>
                    {name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">
                Year
              </label>
              <input
                type="number"
                value={selectedYear}
                onChange={(e) => setSelectedYear(Number(e.target.value))}
                className="w-24 px-3 py-2 border border-slate-300 rounded-lg text-sm"
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={generating}
              className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 disabled:opacity-60"
            >
              {generating ? "Running..." : "▶ Run Payroll Engine"}
            </button>
          </div>

          {message && (
            <p className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-3 py-2 mt-3">
              {message}
            </p>
          )}
          {error && (
            <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2 mt-3">
              {error}
            </p>
          )}
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="flex justify-between items-center px-4 py-3 border-b border-slate-100">
          <h3 className="text-sm font-semibold text-slate-800">
            {isAdmin ? "Generated Payslips" : "Your Payslip History"}
          </h3>
          <span className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-full font-medium">
            {records.length} Record{records.length !== 1 ? "s" : ""}
          </span>
        </div>

        {loading ? (
          <p className="text-slate-500 px-4 py-6">Loading payroll history...</p>
        ) : records.length === 0 ? (
          <p className="text-slate-500 px-4 py-6">No payroll records yet.</p>
        ) : (
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 uppercase text-xs">
              <tr>
                <th className="px-4 py-3">Period</th>
                <th className="px-4 py-3">Gross Pay</th>
                <th className="px-4 py-3">Tax</th>
                <th className="px-4 py-3">Net Pay</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {records.map((rec) => (
                <tr
                  key={rec.id}
                  className="border-t border-slate-100 hover:bg-slate-50"
                >
                  <td className="px-4 py-3">
                    {monthNames[rec.month - 1]} {rec.year}
                  </td>
                  <td className="px-4 py-3">
                    ₹{rec.basicSalary.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-red-600">
                    - ₹{rec.taxDeduction.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 font-medium">
                    ₹{rec.netSalary.toLocaleString()}
                  </td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                      PAID
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </Layout>
  );
}

export default Payroll;*/
}

import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import {
  generatePayroll,
  getMyPayrollHistory,
  getPayrollForMonth,
} from "../api/payrollApi";
import type { PayrollRecordResponse } from "../types/payroll.types";
import Layout from "../components/Layout";

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function Payroll() {
  const { role } = useAuth();
  const isAdmin = role === "ROLE_ADMIN";

  const [records, setRecords] = useState<PayrollRecordResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [generating, setGenerating] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const fetchHistory = async (month: number, year: number) => {
    setLoading(true);
    try {
      const data = isAdmin
        ? await getPayrollForMonth(month, year)
        : await getMyPayrollHistory();
      setRecords(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory(selectedMonth, selectedYear);
  }, [isAdmin, selectedMonth, selectedYear]);

  const handleGenerate = async () => {
    setError("");
    setMessage("");
    setGenerating(true);
    try {
      const result = await generatePayroll(selectedMonth, selectedYear);
      setMessage(result.message);
      await fetchHistory(selectedMonth, selectedYear);
    } catch (err) {
      if (axios.isAxiosError(err) && err.response) {
        setError(err.response.data.error || "Failed to generate payroll");
      } else {
        setError("Something went wrong.");
      }
    } finally {
      setGenerating(false);
    }
  };

  return (
    <Layout title="Payroll">
      {isAdmin && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 mb-6">
          <h3 className="text-sm font-semibold text-slate-800 mb-4 flex items-center gap-2">
            💵 Payroll Engine
          </h3>
          <div className="flex items-end gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">
                Target Month
              </label>
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(Number(e.target.value))}
                className="px-3 py-2 border border-slate-300 rounded-lg text-sm min-w-[140px]"
              >
                {monthNames.map((name, index) => (
                  <option key={name} value={index + 1}>
                    {name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">
                Year
              </label>
              <input
                type="number"
                value={selectedYear}
                onChange={(e) => setSelectedYear(Number(e.target.value))}
                className="w-24 px-3 py-2 border border-slate-300 rounded-lg text-sm"
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={generating}
              className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 disabled:opacity-60"
            >
              {generating ? "Running..." : "▶ Run Payroll Engine"}
            </button>
          </div>

          {message && (
            <p className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-3 py-2 mt-3">
              {message}
            </p>
          )}
          {error && (
            <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2 mt-3">
              {error}
            </p>
          )}
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="flex justify-between items-center px-4 py-3 border-b border-slate-100">
          <h3 className="text-sm font-semibold text-slate-800">
            {isAdmin
              ? `Payslips for ${monthNames[selectedMonth - 1]} ${selectedYear}`
              : "Your Payslip History"}
          </h3>
          <span className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-full font-medium">
            {records.length} Record{records.length !== 1 ? "s" : ""}
          </span>
        </div>

        {loading ? (
          <p className="text-slate-500 px-4 py-6">Loading payroll history...</p>
        ) : records.length === 0 ? (
          <p className="text-slate-500 px-4 py-6">
            No payroll records for this period.
          </p>
        ) : (
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 uppercase text-xs">
              <tr>
                {isAdmin && <th className="px-4 py-3">Employee</th>}
                <th className="px-4 py-3">Period</th>
                <th className="px-4 py-3">Gross Pay</th>
                <th className="px-4 py-3">Tax</th>
                <th className="px-4 py-3">Net Pay</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {records.map((rec) => (
                <tr
                  key={rec.id}
                  className="border-t border-slate-100 hover:bg-slate-50"
                >
                  {isAdmin && (
                    <td className="px-4 py-3">
                      {rec.employeeName} ({rec.employeeId})
                    </td>
                  )}
                  <td className="px-4 py-3">
                    {monthNames[rec.month - 1]} {rec.year}
                  </td>
                  <td className="px-4 py-3">
                    ₹{rec.basicSalary.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-red-600">
                    - ₹{rec.taxDeduction.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 font-medium">
                    ₹{rec.netSalary.toLocaleString()}
                  </td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                      PAID
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </Layout>
  );
}

export default Payroll;
