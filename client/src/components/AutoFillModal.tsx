import { useRef } from "react";
import { motion } from "framer-motion";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { Check, Download } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useAutoFill } from "@/hooks/useAutoFill";
import type { Application } from "@/types";
import { cn } from "@/lib/utils";

interface AutoFillModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  application: Application | null;
  onConfirm?: () => void;
}

export function AutoFillModal({
  open,
  onOpenChange,
  application,
  onConfirm,
}: AutoFillModalProps) {
  const { getMappedFields } = useAutoFill();
  const printRef = useRef<HTMLDivElement>(null);

  const customer = application?.customer;
  const formType = application?.formType ?? "";
  const rows = customer ? getMappedFields(formType, customer) : [];

  const handleExportPDF = async () => {
    if (!printRef.current) return;
    const canvas = await html2canvas(printRef.current, { scale: 2 });
    const img = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const w = pdf.internal.pageSize.getWidth();
    const h = (canvas.height * w) / canvas.width;
    pdf.addImage(img, "PNG", 0, 0, w, h);
    pdf.save(`Muktai-Xerox-${application?.id ?? "form"}.pdf`);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Auto-Fill: {formType}</DialogTitle>
        </DialogHeader>

        <div ref={printRef} className="space-y-4 p-4 bg-slate-50 rounded-lg">
          <p className="text-sm text-slate-600">
            Application ID: <strong>{application?.id}</strong>
          </p>
          <div className="grid gap-2">
            {rows.map((row, i) => (
              <motion.div
                key={`${row.profileKey}-${i}`}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.02 }}
                className={cn(
                  "flex items-center justify-between rounded-lg border px-3 py-2 text-sm",
                  row.filled
                    ? "border-green-200 bg-green-50/50"
                    : "border-slate-200 bg-slate-50/50"
                )}
              >
                <span className="text-slate-600">{row.formLabel}</span>
                <span className="flex items-center gap-2">
                  {row.filled ? (
                    <Check className="h-4 w-4 text-green-600" />
                  ) : null}
                  <span
                    className={cn(
                      "font-medium",
                      row.filled ? "text-green-800" : "text-slate-400"
                    )}
                  >
                    {row.value || "—"}
                  </span>
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleExportPDF}>
            <Download className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
          <Button
            onClick={() => {
              onConfirm?.();
              onOpenChange(false);
            }}
          >
            Confirm & Mark Processing
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
