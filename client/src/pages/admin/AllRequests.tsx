import { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { AutoFillModal } from "@/components/AutoFillModal";
import { applicationsApi } from "@/lib/api";
import { formTemplates } from "@/lib/formTemplates";
import type { Application } from "@/types";
import { cn } from "@/lib/utils";

export function AllRequests() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [formFilter, setFormFilter] = useState<string>("");
  const [autoFillApp, setAutoFillApp] = useState<Application | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await applicationsApi.getAll({
        status: statusFilter || undefined,
        formType: formFilter || undefined,
      });
      setApplications((res.data as Application[]) || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [statusFilter, formFilter]);

  const updateStatus = async (id: string, status: string) => {
    try {
      await applicationsApi.updateStatus(id, status);
      load();
    } catch (e) {
      console.error(e);
    }
  };

  const openAutoFill = (app: Application) => {
    setAutoFillApp(app);
    setModalOpen(true);
  };

  const onConfirmAutoFill = () => {
    if (autoFillApp) updateStatus(autoFillApp._id, "In Progress");
    setAutoFillApp(null);
    setModalOpen(false);
    load();
  };

  if (loading && applications.length === 0) {
    return (
      <div className="flex justify-center py-12">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-dark">All Requests</h2>

      <div className="flex flex-wrap gap-4">
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">All</SelectItem>
            <SelectItem value="Pending">Pending</SelectItem>
            <SelectItem value="In Progress">In Progress</SelectItem>
            <SelectItem value="Done">Done</SelectItem>
          </SelectContent>
        </Select>
        <Select value={formFilter} onValueChange={setFormFilter}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Form Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">All</SelectItem>
            {formTemplates.map((t) => (
              <SelectItem key={t.formType} value={t.formType}>{t.formType}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button variant="outline" onClick={load}>Refresh</Button>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left p-4 font-medium text-slate-700">ID</th>
                <th className="text-left p-4 font-medium text-slate-700">Form</th>
                <th className="text-left p-4 font-medium text-slate-700">Customer</th>
                <th className="text-left p-4 font-medium text-slate-700">Status</th>
                <th className="text-left p-4 font-medium text-slate-700">Urgency</th>
                <th className="text-left p-4 font-medium text-slate-700">Date</th>
                <th className="text-left p-4 font-medium text-slate-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr key={app._id} className="border-b border-slate-100 hover:bg-slate-50/50">
                  <td className="p-4 font-mono text-primary">{app.id}</td>
                  <td className="p-4">{app.formType}</td>
                  <td className="p-4">
                    {app.customer
                      ? `${(app.customer as { firstName?: string }).firstName} ${(app.customer as { lastName?: string }).lastName}`
                      : "—"}
                  </td>
                  <td className="p-4">
                    <Select
                      value={app.status}
                      onValueChange={(v) => updateStatus(app._id, v)}
                    >
                      <SelectTrigger className={cn(
                        "w-32 border-0 bg-transparent shadow-none p-0 h-auto font-medium",
                        app.status === "Done" && "text-green-600",
                        app.status === "In Progress" && "text-sky-600",
                        app.status === "Pending" && "text-slate-600"
                      )}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Pending">Pending</SelectItem>
                        <SelectItem value="In Progress">In Progress</SelectItem>
                        <SelectItem value="Done">Done</SelectItem>
                      </SelectContent>
                    </Select>
                  </td>
                  <td className="p-4">{app.urgency}</td>
                  <td className="p-4 text-slate-600">
                    {app.date ? new Date(app.date).toLocaleDateString() : "—"}
                  </td>
                  <td className="p-4">
                    <Button size="sm" variant="outline" onClick={() => openAutoFill(app)}>
                      Auto Fill
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {applications.length === 0 && (
          <p className="text-center text-slate-500 py-12">No applications found.</p>
        )}
      </div>

      <AutoFillModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        application={autoFillApp}
        onConfirm={onConfirmAutoFill}
      />
    </div>
  );
}
