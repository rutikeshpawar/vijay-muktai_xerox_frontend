import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [1, 2, 3, 4];

interface ProgressStepsProps {
  current: number;
  labels?: string[];
}

export function ProgressSteps({ current, labels }: ProgressStepsProps) {
  return (
    <div className="flex items-center justify-between w-full max-w-2xl mx-auto mb-8">
      {steps.map((step, i) => {
        const isActive = step <= current;
        const isCurrent = step === current;
        return (
          <div key={step} className="flex flex-1 items-center">
            <div className="flex flex-col items-center">
              <motion.div
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-full border-2 font-semibold text-sm",
                  isActive
                    ? "border-primary bg-primary text-white"
                    : "border-slate-200 bg-white text-slate-400"
                )}
                initial={false}
                animate={{
                  scale: isCurrent ? 1.05 : 1,
                  borderColor: isActive ? "#F97316" : "#e2e8f0",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                {isActive && step < current ? (
                  <Check className="h-5 w-5" />
                ) : (
                  step
                )}
              </motion.div>
              {labels?.[i] && (
                <span
                  className={cn(
                    "mt-2 text-xs font-medium hidden sm:block max-w-[80px] text-center",
                    isActive ? "text-primary" : "text-slate-400"
                  )}
                >
                  {labels[i]}
                </span>
              )}
            </div>
            {i < steps.length - 1 && (
              <div
                className={cn(
                  "flex-1 h-0.5 mx-2 rounded transition-colors",
                  step < current ? "bg-primary" : "bg-slate-200"
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
