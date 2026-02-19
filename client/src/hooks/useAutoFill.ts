import { useCallback } from "react";
import { getTemplateByFormType } from "@/lib/formTemplates";
import type { CustomerProfile } from "@/types";

export function useAutoFill() {
  const getMappedFields = useCallback(
    (formType: string, customer: CustomerProfile) => {
      const template = getTemplateByFormType(formType);
      if (!template) return [];
      return template.fields.map(({ profileKey, formLabel }) => {
        const value =
          customer[profileKey as keyof CustomerProfile] ?? "";
        return {
          profileKey,
          formLabel,
          value: String(value ?? ""),
          filled: !!value,
        };
      });
    },
    []
  );

  return { getMappedFields };
}
