import { motion } from "framer-motion";
import { formTemplates } from "@/lib/formTemplates";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export function FormsLibrary() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-dark">Forms Library</h2>
      <p className="text-slate-600">
        Each template defines the mapping from profile fields to government form field names.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {formTemplates.map((template, i) => (
          <motion.div
            key={template.formType}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
          >
            <Card>
              <CardHeader className="pb-2">
                <span className="text-xs font-medium text-primary">{template.category}</span>
                <h3 className="font-semibold text-dark">{template.formType}</h3>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="text-sm text-slate-600 space-y-1 max-h-40 overflow-y-auto">
                  {template.fields.slice(0, 8).map((f) => (
                    <li key={f.profileKey}>
                      <span className="text-slate-400">{f.profileKey}</span>
                      <span className="mx-1">→</span>
                      <span>{f.formLabel}</span>
                    </li>
                  ))}
                  {template.fields.length > 8 && (
                    <li className="text-slate-400">+{template.fields.length - 8} more</li>
                  )}
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
