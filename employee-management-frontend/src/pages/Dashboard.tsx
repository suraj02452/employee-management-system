import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getMyProfile, getAllEmployees } from "../api/employeeApi";
import { getAllLogs } from "../api/attendanceApi";
import { getAllLeaveRequests, getPendingLeaveRequests } from "../api/leaveApi";
import { getPayrollForMonth } from "../api/payrollApi";
import type { EmployeeResponse } from "../types/employee.types";
import Layout from "../components/Layout";

interface ActivityItem {
  id: string;
  description: string;
  timestamp: string;
}

function Dashboard() {
  const { role, email } = useAuth();
  const isAdmin = role === "ROLE_ADMIN";

  const [profile, setProfile] = useState<EmployeeResponse | null>(null);
  const [totalEmployees, setTotalEmployees] = useState(0);
  const [presentToday, setPresentToday] = useState(0);
  const [onLeave, setOnLeave] = useState(0);
  const [payrollProcessed, setPayrollProcessed] = useState(0);
  const [pendingCount, setPendingCount] = useState(0);
  const [activity, setActivity] = useState<ActivityItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const profileData = await getMyProfile();
        setProfile(profileData);

        if (isAdmin) {
          const today = new Date().toDateString();
          const now = new Date();

          const [employees, logs, leaveRequests, pending, payroll] =
            await Promise.all([
              getAllEmployees(),
              getAllLogs(),
              getAllLeaveRequests(),
              getPendingLeaveRequests(),
              getPayrollForMonth(now.getMonth() + 1, now.getFullYear()),
            ]);

          setTotalEmployees(employees.length);

          const presentTodaySet = new Set(
            logs
              .filter(
                (log) => new Date(log.punchInTime).toDateString() === today,
              )
              .map((log) => log.employeeId),
          );
          setPresentToday(presentTodaySet.size);

          const onLeaveToday = leaveRequests.filter((req) => {
            if (req.status !== "APPROVED") return false;
            const start = new Date(req.startDate);
            const end = new Date(req.endDate);
            const todayDate = new Date();
            return todayDate >= start && todayDate <= end;
          });
          setOnLeave(onLeaveToday.length);

          const totalNetPay = payroll.reduce(
            (sum, rec) => sum + rec.netSalary,
            0,
          );
          setPayrollProcessed(totalNetPay);

          setPendingCount(pending.length);

          const attendanceActivity: ActivityItem[] = logs
            .slice(0, 10)
            .map((log) => ({
              id: `att-${log.id}`,
              description: `${log.employeeName} punched ${log.status === "PUNCHED_IN" ? "in" : "out"}`,
              timestamp: log.punchOutTime ?? log.punchInTime,
            }));

          const leaveActivity: ActivityItem[] = leaveRequests
            .filter((req) => req.requestedAt)
            .slice(0, 10)
            .map((req) => ({
              id: `leave-${req.id}`,
              description: `${req.employeeName} requested leave (${req.status})`,
              timestamp: req.requestedAt as string,
            }));

          const combined = [...attendanceActivity, ...leaveActivity]
            .sort(
              (a, b) =>
                new Date(b.timestamp).getTime() -
                new Date(a.timestamp).getTime(),
            )
            .slice(0, 6);

          setActivity(combined);
        }
      } catch (err) {
        console.error("Failed to load dashboard data", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [isAdmin]);

  return (
    <Layout title="Dashboard">
      <h3 className="text-lg font-semibold text-slate-800 mb-1">
        Welcome back, {profile?.firstName ?? email}!
      </h3>
      <p className="text-sm text-slate-500 mb-6">
        Here's what's happening today.
      </p>

      {loading ? (
        <p className="text-slate-500">Loading dashboard...</p>
      ) : (
        <>
          {isAdmin && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <StatCard label="Total Employees" value={totalEmployees} />
                <StatCard label="Present Today" value={presentToday} />
                <StatCard label="On Leave" value={onLeave} />
                <StatCard
                  label="Payroll Processed"
                  value={`₹${payrollProcessed.toLocaleString()}`}
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
                <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 p-5">
                  <h3 className="text-sm font-semibold text-slate-800 mb-3">
                    Recent Activity
                  </h3>
                  {activity.length === 0 ? (
                    <p className="text-sm text-slate-400">
                      No recent activity.
                    </p>
                  ) : (
                    <ul className="space-y-2">
                      {activity.map((item) => (
                        <li
                          key={item.id}
                          className="text-sm text-slate-600 flex justify-between border-b border-slate-100 pb-2 last:border-0"
                        >
                          <span>{item.description}</span>
                          <span className="text-slate-400 text-xs">
                            {new Date(item.timestamp).toLocaleString()}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="bg-slate-900 text-white rounded-xl p-5">
                  <h3 className="text-sm font-semibold mb-3">
                    Pending Actions
                  </h3>
                  <div className="flex flex-col items-center justify-center py-4">
                    <span className="text-3xl font-bold text-amber-400">
                      {pendingCount}
                    </span>
                    <span className="text-xs text-slate-400 mt-1">
                      Pending leave requests
                    </span>
                  </div>
                </div>
              </div>
            </>
          )}

          {profile && (
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 max-w-md">
              <h2 className="text-lg font-semibold text-slate-800 mb-4">
                Your Profile
              </h2>
              <div className="space-y-2 text-sm">
                <p>
                  <span className="text-slate-500">Name:</span>{" "}
                  {profile.firstName} {profile.lastName}
                </p>
                <p>
                  <span className="text-slate-500">Employee ID:</span>{" "}
                  {profile.employeeId}
                </p>
                <p>
                  <span className="text-slate-500">Department:</span>{" "}
                  {profile.department}
                </p>
                <p>
                  <span className="text-slate-500">Designation:</span>{" "}
                  {profile.designation}
                </p>
              </div>
            </div>
          )}
        </>
      )}
    </Layout>
  );
}

interface StatCardProps {
  label: string;
  value: number | string;
}

function StatCard({ label, value }: StatCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
      <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
        {label}
      </p>
      <p className="text-2xl font-bold text-slate-800 mt-1">{value}</p>
    </div>
  );
}

export default Dashboard;
