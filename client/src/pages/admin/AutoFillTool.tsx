import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { AutoFillModal } from "@/components/AutoFillModal";
import { applicationsApi } from "@/lib/api";
import type { Application } from "@/types";

export function AutoFillTool() {
  const [pending, setPending] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Application | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const res = await applicationsApi.getAll({ status: "Pending" });
        setPending((res.data as Application[]) || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const openModal = (app: Application) => {
    setSelected(app);
    setModalOpen(true);
  };

  const onConfirm = () => {
    setPending((prev) => prev.filter((a) => a._id !== selected?._id));
    setSelected(null);
    setModalOpen(false);
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-dark">Auto-Fill Tool</h2>
      <p className="text-slate-600">
        Pending applications: {pending.length}. Click &quot;Auto Fill&quot; to open the mapping modal, then confirm to mark as In Progress or export PDF.
      </p>

      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="text-left p-4 font-medium text-slate-700">ID</th>
              <th className="text-left p-4 font-medium text-slate-700">Form</th>
              <th className="text-left p-4 font-medium text-slate-700">Customer</th>
              <th className="text-left p-4 font-medium text-slate-700">Action</th>
            </tr>
          </thead>
          <tbody>
            {pending.map((app) => (
              <tr key={app._id} className="border-b border-slate-100 hover:bg-slate-50/50">
                <td className="p-4 font-mono text-primary">{app.id}</td>
                <td className="p-4">{app.formType}</td>
                <td className="p-4">
                  {app.customer
                    ? `${(app.customer as { firstName?: string }).firstName} ${(app.customer as { lastName?: string }).lastName}`
                    : "—"}
                </td>
                <td className="p-4">
                  <Button size="sm" onClick={() => openModal(app)}>
                    Auto Fill
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {pending.length === 0 && (
          <p className="text-center text-slate-500 py-12">No pending applications.</p>
        )}
      </div>

      <AutoFillModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        application={selected}
        onConfirm={onConfirm}
      />
    </div>
  );
}
