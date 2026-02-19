import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { FileText, ClipboardList, Search, Zap, Shield, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ServiceCard } from "@/components/ServiceCard";
import { formTemplates, FORM_CATEGORIES } from "@/lib/formTemplates";

const stats = [
  { key: "forms", icon: FileText },
  { key: "types", icon: ClipboardList },
  { key: "accuracy", icon: Shield },
  { key: "price", icon: Zap },
  { key: "languages", icon: Clock },
];

const stepLabels = ["steps.step1", "steps.step2", "steps.step3", "steps.step4"];

const categoryIcons: Record<string, React.ReactNode> = {
  [FORM_CATEGORIES.govtJobs]: <FileText className="h-6 w-6" />,
  [FORM_CATEGORIES.identity]: <ClipboardList className="h-6 w-6" />,
  [FORM_CATEGORIES.passport]: <FileText className="h-6 w-6" />,
  [FORM_CATEGORIES.scholarship]: <FileText className="h-6 w-6" />,
  [FORM_CATEGORIES.certificate]: <FileText className="h-6 w-6" />,
  [FORM_CATEGORIES.health]: <FileText className="h-6 w-6" />,
};

export function Home() {
  const { t } = useTranslation();
  const featuredForms = formTemplates.slice(0, 6);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-dark via-slate-900 to-dark text-white py-20 md:py-28">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2 0vMjBoMjB2MjBIMzVWMzZoMjB2MjBIMzV2MjBoLTJWMTBoLTJ2MjBoLTJWMzZoLTJ2MjBoLTJWMzBoLTJ2MjBoLTJ2LTQwaDIwdi0yMEgxMHYtMjBoMnYyMGgyVjBoMnYyMGgyVjBoMnYyMGgyVjBoMnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-40" />
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-info/10 rounded-full blur-3xl" />
        <div className="container relative mx-auto px-4 text-center">
          <motion.h1
            className="text-4xl md:text-6xl font-extrabold tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-primary">Muktai</span> Xerox
          </motion.h1>
          <motion.p
            className="mt-4 text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            {t("hero.tagline")}
          </motion.p>
          <motion.p
            className="mt-2 text-slate-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {t("hero.subtitle")}
          </motion.p>
          <motion.div
            className="mt-8 flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Link to="/apply">
              <Button size="lg" className="gradient-btn text-base px-8">
                {t("hero.getStarted")}
              </Button>
            </Link>
            <Link to="/services">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                {t("servicesTitle")}
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-slate-200 bg-white py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-8 md:gap-12">
            {stats.map(({ key, icon: Icon }, i) => (
              <motion.div
                key={key}
                className="flex items-center gap-2 text-slate-700"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Icon className="h-5 w-5 text-primary" />
                <span className="font-semibold">{t(`stats.${key}`)}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 text-center">
          <motion.h2
            className="text-3xl font-bold text-dark"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {t("howItWorks")}
          </motion.h2>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((n) => (
              <motion.div
                key={n}
                className="relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: n * 0.1 }}
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed border-primary text-xl font-bold text-primary">
                  {n}
                </div>
                <p className="mt-4 font-medium text-slate-700">{t(stepLabels[n - 1])}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Auto-Fill section */}
      <section className="py-16 bg-dark text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold">{t("autoFill")}</h2>
              <p className="mt-4 text-slate-300">{t("autoFillDesc")}</p>
            </motion.div>
            <motion.div
              className="rounded-xl border border-slate-600 bg-slate-800/50 p-6"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Candidate's Name</span>
                  <span className="text-green-400">✓ Filled</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Date of Birth</span>
                  <span className="text-green-400">✓ Filled</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Aadhaar Number</span>
                  <span className="text-green-400">✓ Filled</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Service cards */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-3xl font-bold text-dark text-center"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {t("servicesTitle")}
          </motion.h2>
          <p className="text-center text-slate-600 mt-2">{t("servicesSubtitle")}</p>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredForms.map((form, i) => (
              <ServiceCard
                key={form.formType}
                title={form.formType}
                description={`Government form: ${form.formType}`}
                category={form.category}
                icon={categoryIcons[form.category]}
                index={i}
              />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/services">
              <Button variant="outline">View all services</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* WhatsApp */}
      <a
        href="https://wa.me/919876543210?text=Hi+Muktai+Xerox"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg animate-pulse-slow hover:scale-110 transition-transform"
        aria-label="WhatsApp"
      >
        <svg className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.148-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </div>
  );
}
