import { useEffect, useState } from "react";
import { applicationsApi, customersApi } from "@/lib/api";
import type { Application } from "@/types";
import type { CustomerProfile } from "@/types";

interface CustomerWithApps extends CustomerProfile {
  _id?: string;
  applications?: Application[];
}

export function Customers() {
  const [customers, setCustomers] = useState<CustomerWithApps[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<CustomerWithApps | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await customersApi.getAll();
        const list = (res.data as (CustomerProfile & { _id: string })[]) || [];
        const appRes = await applicationsApi.getAll({});
        const apps = (appRes.data as Application[]) || [];
        const byPhone = new Map<string, Application[]>();
        apps.forEach((a) => {
          const c = a.customer as { phone?: string };
          if (c?.phone) {
            if (!byPhone.has(c.phone)) byPhone.set(c.phone, []);
            byPhone.get(c.phone)!.push(a);
          }
        });
        setCustomers(
          list.map((c) => ({
            ...c,
            applications: byPhone.get(c.phone) || [],
          }))
        );
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-dark">Customers</h2>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="p-4 border-b border-slate-200 font-medium text-slate-700">
            All profiles ({customers.length})
          </div>
          <ul className="max-h-[60vh] overflow-y-auto">
            {customers.map((c) => (
              <li
                key={c.phone}
                onClick={() => setSelected(c)}
                className={`p-4 border-b border-slate-100 cursor-pointer hover:bg-slate-50 ${
                  selected?.phone === c.phone ? "bg-primary/10 border-l-4 border-l-primary" : ""
                }`}
              >
                <p className="font-medium text-dark">
                  {c.firstName} {c.lastName}
                </p>
                <p className="text-sm text-slate-600">{c.phone}</p>
                <p className="text-xs text-slate-500">{c.applications?.length ?? 0} applications</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          {!selected ? (
            <p className="text-slate-500">Select a customer to view profile and applications.</p>
          ) : (
            <>
              <h3 className="font-semibold text-dark mb-4">Profile</h3>
              <dl className="grid grid-cols-2 gap-2 text-sm">
                <dt className="text-slate-500">Name</dt>
                <dd>{selected.firstName} {selected.middleName} {selected.lastName}</dd>
                <dt className="text-slate-500">Phone</dt>
                <dd>{selected.phone}</dd>
                <dt className="text-slate-500">Email</dt>
                <dd>{selected.email || "—"}</dd>
                <dt className="text-slate-500">DOB</dt>
                <dd>{selected.dob ? new Date(selected.dob).toLocaleDateString() : "—"}</dd>
                <dt className="text-slate-500">Address</dt>
                <dd>{selected.address}, {selected.district}, {selected.pin}</dd>
              </dl>
              <h3 className="font-semibold text-dark mt-6 mb-2">Applications</h3>
              <ul className="space-y-1 text-sm">
                {selected.applications?.map((a) => (
                  <li key={a._id} className="text-slate-600">
                    {a.id} — {a.formType} ({a.status})
                  </li>
                ))}
                {!selected.applications?.length && <li className="text-slate-500">None</li>}
              </ul>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
