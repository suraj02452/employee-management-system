import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { punchIn, punchOut, getMyLogs, getAllLogs } from "../api/attendanceApi";
import type { AttendanceLogResponse } from "../types/attendance.types";
import Layout from "../components/Layout";

function Attendance() {
  const { role } = useAuth();
  const [logs, setLogs] = useState<AttendanceLogResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionError, setActionError] = useState("");
  const [actionLoading, setActionLoading] = useState(false);

  const isAdmin = role === "ROLE_ADMIN";

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const data = isAdmin ? await getAllLogs() : await getMyLogs();
      setLogs(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, [isAdmin]);

  const myCurrentStatus = !isAdmin && logs.length > 0 ? logs[0].status : null;

  const handlePunchIn = async () => {
    setActionError("");
    setActionLoading(true);
    try {
      await punchIn();
      await fetchLogs();
    } catch (err) {
      if (axios.isAxiosError(err) && err.response) {
        setActionError(err.response.data.error);
      }
    } finally {
      setActionLoading(false);
    }
  };

  const handlePunchOut = async () => {
    setActionError("");
    setActionLoading(true);
    try {
      await punchOut();
      await fetchLogs();
    } catch (err) {
      if (axios.isAxiosError(err) && err.response) {
        setActionError(err.response.data.error);
      }
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <Layout title="Attendance">
      {!isAdmin && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-6 max-w-md">
          <p className="text-sm text-slate-500 mb-3">
            Current status:{" "}
            <span
              className={
                myCurrentStatus === "PUNCHED_IN"
                  ? "text-green-600 font-medium"
                  : "text-slate-600 font-medium"
              }
            >
              {myCurrentStatus === "PUNCHED_IN"
                ? "Punched In"
                : "Punched Out / Not started"}
            </span>
          </p>

          {actionError && (
            <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2 mb-3">
              {actionError}
            </p>
          )}

          <div className="flex gap-2">
            <button
              onClick={handlePunchIn}
              disabled={actionLoading || myCurrentStatus === "PUNCHED_IN"}
              className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Punch In
            </button>
            <button
              onClick={handlePunchOut}
              disabled={actionLoading || myCurrentStatus !== "PUNCHED_IN"}
              className="px-4 py-2 text-sm font-medium text-white bg-slate-700 rounded-lg hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Punch Out
            </button>
          </div>
        </div>
      )}

      {loading ? (
        <p className="text-slate-500">Loading logs...</p>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 uppercase text-xs">
              <tr>
                {isAdmin && <th className="px-4 py-3">Employee</th>}
                <th className="px-4 py-3">Punch In</th>
                <th className="px-4 py-3">Punch Out</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr
                  key={log.id}
                  className="border-t border-slate-100 hover:bg-slate-50"
                >
                  {isAdmin && (
                    <td className="px-4 py-3">
                      {log.employeeName} ({log.employeeId})
                    </td>
                  )}
                  <td className="px-4 py-3">
                    {new Date(log.punchInTime).toLocaleString()}
                  </td>
                  <td className="px-4 py-3">
                    {log.punchOutTime
                      ? new Date(log.punchOutTime).toLocaleString()
                      : "—"}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        log.status === "PUNCHED_IN"
                          ? "bg-green-100 text-green-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {log.status.replace("_", " ")}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Layout>
  );
}

export default Attendance;
