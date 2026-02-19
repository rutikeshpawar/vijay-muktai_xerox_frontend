import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAppStore } from "@/store/appStore";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, FileText, Home, Phone, ClipboardList, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TricolorBar } from "./TricolorBar";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/", labelKey: "nav.home", icon: Home },
  { to: "/services", labelKey: "nav.services", icon: FileText },
  { to: "/apply", labelKey: "nav.apply", icon: ClipboardList },
  { to: "/track", labelKey: "nav.track", icon: Search },
  { to: "/contact", labelKey: "nav.contact", icon: Phone },
];

const langs = [
  { code: "en" as const, label: "EN" },
  { code: "hi" as const, label: "हि" },
  { code: "mr" as const, label: "मर" },
];

export function Navbar() {
  const { t, i18n } = useTranslation();
  const { language, setLanguage } = useAppStore();
  const [open, setOpen] = useState(false);

  const changeLang = (code: "en" | "hi" | "mr") => {
    setLanguage(code);
    i18n.changeLanguage(code);
  };

  return (
    <>
      <header className="sticky top-0 z-40 glass-nav">
        <nav className="container mx-auto flex h-14 items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2 font-bold text-dark">
            <span className="text-primary">Muktai</span> Xerox
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {navItems.map(({ to, labelKey, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className="text-sm font-medium text-slate-600 hover:text-primary transition-colors flex items-center gap-1"
              >
                <Icon className="h-4 w-4" />
                {t(labelKey)}
              </Link>
            ))}
            <div className="flex gap-1">
              {langs.map(({ code, label }) => (
                <button
                  key={code}
                  onClick={() => changeLang(code)}
                  className={cn(
                    "px-2 py-1 rounded text-sm font-medium",
                    language === code
                      ? "bg-primary text-white"
                      : "text-slate-600 hover:bg-slate-100"
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
            <Link to="/admin/login">
              <Button variant="outline" size="sm">
                {t("nav.admin")}
              </Button>
            </Link>
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-slate-200 bg-white/95 backdrop-blur"
            >
              <div className="container mx-auto flex flex-col gap-2 px-4 py-4">
                {navItems.map(({ to, labelKey, icon: Icon }) => (
                  <Link
                    key={to}
                    to={to}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2 py-2 text-slate-700"
                  >
                    <Icon className="h-4 w-4" />
                    {t(labelKey)}
                  </Link>
                ))}
                <div className="flex gap-2 pt-2">
                  {langs.map(({ code, label }) => (
                    <button
                      key={code}
                      onClick={() => {
                        changeLang(code);
                        setOpen(false);
                      }}
                      className={cn(
                        "px-3 py-1.5 rounded text-sm",
                        language === code ? "bg-primary text-white" : "bg-slate-100"
                      )}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <Link to="/admin/login" onClick={() => setOpen(false)}>
                  <Button variant="outline" className="w-full mt-2">
                    {t("nav.admin")}
                  </Button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      <TricolorBar />
    </>
  );
}
