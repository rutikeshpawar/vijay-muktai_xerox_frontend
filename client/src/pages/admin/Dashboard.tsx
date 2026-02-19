import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FileText, Clock, CheckCircle, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { analyticsApi, applicationsApi } from "@/lib/api";
import type { Application } from "@/types";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

export function Dashboard() {
  const [summary, setSummary] = useState({ total: 0, pending: 0, inProgress: 0, done: 0 });
  const [charts, setCharts] = useState<{
    byType: { _id: string; count: number }[];
    byStatus: { _id: string; count: number }[];
  }>({ byType: [], byStatus: [] });
  const [recent, setRecent] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [sumRes, chartsRes, appRes] = await Promise.all([
          analyticsApi.summary(),
          analyticsApi.charts(),
          applicationsApi.getAll({}),
        ]);
        setSummary(sumRes.data);
        setCharts(chartsRes.data);
        setRecent((appRes.data as Application[]).slice(0, 5));
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const statusColors = ["#94a3b8", "#0EA5E9", "#10B981"];
  const doughnutData = charts.byStatus.length
    ? charts.byStatus.map((s, i) => ({ name: s._id, value: s.count, fill: statusColors[i] ?? "#94a3b8" }))
    : [{ name: "Pending", value: summary.pending, fill: "#94a3b8" }, { name: "In Progress", value: summary.inProgress, fill: "#0EA5E9" }, { name: "Done", value: summary.done, fill: "#10B981" }];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[40vh]">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-dark">Dashboard</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total", value: summary.total, icon: FileText, color: "text-primary" },
          { label: "Pending", value: summary.pending, icon: Clock, color: "text-slate-600" },
          { label: "In Progress", value: summary.inProgress, icon: Zap, color: "text-info" },
          { label: "Done", value: summary.done, icon: CheckCircle, color: "text-success" },
        ].map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="text-slate-600 text-sm">{item.label}</span>
              <item.icon className={`h-8 w-8 ${item.color}`} />
            </div>
            <p className="text-2xl font-bold text-dark mt-2">{item.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <motion.div
          className="rounded-xl border border-slate-200 bg-white p-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="font-semibold text-dark mb-4">Status Overview</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={doughnutData} dataKey="value" nameKey="name" innerRadius={60} outerRadius={80}>
                  {doughnutData.map((entry, i) => (
                    <Cell key={i} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          className="rounded-xl border border-slate-200 bg-white p-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <h3 className="font-semibold text-dark mb-4">Recent Applications</h3>
          <ul className="space-y-2">
            {recent.length === 0 && <p className="text-slate-500 text-sm">No applications yet.</p>}
            {recent.map((app) => (
              <li key={app._id} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                <span className="font-mono text-sm text-primary">{app.id}</span>
                <span className="text-slate-600 text-sm">{app.formType}</span>
                <Link to={`/admin/requests?highlight=${app.id}`}>
                  <Button size="sm" variant="outline">Auto-Fill</Button>
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/admin/requests" className="inline-block mt-4 text-primary text-sm font-medium">
            View all →
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
