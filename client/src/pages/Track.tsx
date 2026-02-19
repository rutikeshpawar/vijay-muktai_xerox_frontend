import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { applicationsApi } from "@/lib/api";
import type { Application } from "@/types";
import { cn } from "@/lib/utils";

const statusSteps = [
  { key: "received", status: "Pending", color: "bg-slate-400" },
  { key: "processing", status: "In Progress", color: "bg-info" },
  { key: "completed", status: "Done", color: "bg-success" },
];

export function Track() {
  const { t } = useTranslation();
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [app, setApp] = useState<Application | null>(null);
  const [error, setError] = useState<string | null>(null);

  const search = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    setApp(null);
    try {
      const res = await applicationsApi.track(query.trim());
      setApp(res.data as Application);
    } catch {
      setError("No application found");
    } finally {
      setLoading(false);
    }
  };

  const statusIndex = app
    ? statusSteps.findIndex((s) => s.status === app.status) >= 0
      ? statusSteps.findIndex((s) => s.status === app.status) + 1
      : 1
    : 0;

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-xl">
        <motion.h1
          className="text-3xl font-bold text-dark text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {t("trackTitle")}
        </motion.h1>
        <p className="text-center text-slate-600 mt-2">{t("trackSubtitle")}</p>

        <div className="mt-8 flex gap-2">
          <Input
            placeholder={t("trackPlaceholder")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && search()}
            className="focus-ring"
          />
          <Button onClick={search} disabled={loading}>
            <Search className="h-4 w-4 mr-2" />
            {t("search")}
          </Button>
        </div>

        {loading && (
          <div className="mt-8 flex justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          </div>
        )}

        {error && (
          <motion.p
            className="mt-6 text-center text-red-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {error}
          </motion.p>
        )}

        {app && !loading && (
          <motion.div
            className="mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-sm text-slate-500">Application ID</p>
            <p className="text-xl font-mono font-bold text-primary">{app.id}</p>
            <p className="mt-2 text-sm text-slate-600">
              Form: <strong>{app.formType}</strong> · Urgency: {app.urgency}
            </p>

            <div className="mt-8">
              <p className="text-sm font-medium text-slate-700 mb-4">{t("status")}</p>
              <div className="flex items-center">
                {statusSteps.map((step, i) => {
                  const active = i + 1 <= statusIndex;
                  return (
                    <div key={step.key} className="flex flex-1 items-center">
                      <div
                        className={cn(
                          "h-3 w-3 rounded-full shrink-0",
                          active ? step.color : "bg-slate-200"
                        )}
                      />
                      <span
                        className={cn(
                          "ml-2 text-xs font-medium hidden sm:inline",
                          active ? "text-slate-800" : "text-slate-400"
                        )}
                      >
                        {t(step.key)}
                      </span>
                      {i < statusSteps.length - 1 && (
                        <div
                          className={cn(
                            "flex-1 h-0.5 mx-2",
                            active ? step.color : "bg-slate-200"
                          )}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6">
              <span
                className={cn(
                  "inline-flex rounded-full px-3 py-1 text-xs font-medium",
                  app.status === "Done" && "bg-green-100 text-green-800",
                  app.status === "In Progress" && "bg-sky-100 text-sky-800",
                  app.status === "Pending" && "bg-slate-100 text-slate-800"
                )}
              >
                {app.status}
              </span>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
