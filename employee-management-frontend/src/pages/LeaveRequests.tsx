import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  getMyLeaveRequests,
  getAllLeaveRequests,
  cancelLeaveRequest,
  approveLeaveRequest,
  rejectLeaveRequest,
} from "../api/leaveApi";
import type { LeaveRequestResponse } from "../types/leave.types";
import Layout from "../components/Layout";
import RequestLeaveModel from "../components/RequestLeaveModel";

function LeaveRequests() {
  const { role } = useAuth();
  const isAdmin = role === "ROLE_ADMIN";

  const [requests, setRequests] = useState<LeaveRequestResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [actionError, setActionError] = useState("");

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const data = isAdmin
        ? await getAllLeaveRequests()
        : await getMyLeaveRequests();
      setRequests(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, [isAdmin]);

  const handleCancel = async (id: number) => {
    setActionError("");
    try {
      await cancelLeaveRequest(id);
      await fetchRequests();
    } catch (err) {
      console.error(err);
      setActionError("Failed to cancel request.");
    }
  };

  const handleApprove = async (id: number) => {
    setActionError("");
    try {
      await approveLeaveRequest(id);
      await fetchRequests();
    } catch (err) {
      console.error(err);
      setActionError("Failed to approve request.");
    }
  };

  const handleReject = async (id: number) => {
    setActionError("");
    try {
      await rejectLeaveRequest(id);
      await fetchRequests();
    } catch (err) {
      console.error(err);
      setActionError("Failed to reject request.");
    }
  };

  const statusBadge = (status: string) => {
    const styles: Record<string, string> = {
      PENDING: "bg-yellow-100 text-yellow-700",
      APPROVED: "bg-green-100 text-green-700",
      REJECTED: "bg-red-100 text-red-700",
    };
    return (
      <span
        className={`px-2 py-1 rounded-full text-xs font-medium ${styles[status]}`}
      >
        {status}
      </span>
    );
  };

  return (
    <Layout title="Leave Requests">
      {!isAdmin && (
        <div className="flex justify-end mb-4">
          <button
            onClick={() => setShowModal(true)}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
          >
            + Request Leave
          </button>
        </div>
      )}

      {actionError && (
        <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2 mb-4">
          {actionError}
        </p>
      )}

      {loading ? (
        <p className="text-slate-500">Loading requests...</p>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 uppercase text-xs">
              <tr>
                {isAdmin && <th className="px-4 py-3">Employee</th>}
                <th className="px-4 py-3">Start Date</th>
                <th className="px-4 py-3">End Date</th>
                <th className="px-4 py-3">Reason</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((req) => (
                <tr
                  key={req.id}
                  className="border-t border-slate-100 hover:bg-slate-50"
                >
                  {isAdmin && (
                    <td className="px-4 py-3">
                      {req.employeeName} ({req.employeeId})
                    </td>
                  )}
                  <td className="px-4 py-3">{req.startDate}</td>
                  <td className="px-4 py-3">{req.endDate}</td>
                  <td className="px-4 py-3">{req.reason}</td>
                  <td className="px-4 py-3">{statusBadge(req.status)}</td>
                  <td className="px-4 py-3">
                    {!isAdmin && req.status === "PENDING" && (
                      <button
                        onClick={() => handleCancel(req.id)}
                        className="text-red-600 hover:text-red-700 text-xs font-medium"
                      >
                        Cancel
                      </button>
                    )}
                    {isAdmin && req.status === "PENDING" && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleApprove(req.id)}
                          className="text-green-600 hover:text-green-700 text-xs font-medium"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleReject(req.id)}
                          className="text-red-600 hover:text-red-700 text-xs font-medium"
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <RequestLeaveModel
          onClose={() => setShowModal(false)}
          onSuccess={fetchRequests}
        />
      )}
    </Layout>
  );
}

export default LeaveRequests;
