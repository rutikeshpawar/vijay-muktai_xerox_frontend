import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { formTemplates, FORM_CATEGORIES } from "@/lib/formTemplates";
import { ServiceCard } from "@/components/ServiceCard";
import { Input } from "@/components/ui/input";

const categories = Object.values(FORM_CATEGORIES);

export function Services() {
  const { t } = useTranslation();
  const [category, setCategory] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = formTemplates.filter((f) => {
    const matchCategory = !category || f.category === category;
    const matchSearch = !searchQuery || f.formType.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div className="min-h-screen flex flex-col">
      <section className="py-12 bg-gradient-to-b from-slate-50 to-background">
        <div className="container mx-auto px-4">
          <motion.h1
            className="text-3xl md:text-4xl font-bold text-dark"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {t("servicesTitle")}
          </motion.h1>
          <p className="mt-2 text-slate-600">{t("servicesSubtitle")}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            <button
              onClick={() => setCategory("")}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                category === ""
                  ? "bg-primary text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  category === cat
                    ? "bg-primary text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="mt-4 max-w-md">
            <Input
              placeholder="Search form..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-8 flex-1">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((form, i) => (
            <motion.div
              key={form.formType}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.03, 0.3) }}
            >
              <ServiceCard
                title={form.formType}
                description={`Government form: ${form.formType}. Category: ${form.category}.`}
                category={form.category}
                index={i}
              />
            </motion.div>
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="text-center text-slate-500 py-12">No forms match your filter.</p>
        )}
      </section>
    </div>
  );
}
