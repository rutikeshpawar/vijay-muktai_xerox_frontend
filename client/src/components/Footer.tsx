import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { MapPin, Phone, Clock } from "lucide-react";

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-dark text-white mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-lg text-primary mb-2">Muktai Xerox</h3>
            <p className="text-slate-300 text-sm">
              Government form filling service — Osmanabad, Maharashtra
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">{t("contactTitle")}</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0" />
                Osmanabad, Maharashtra, India
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0" />
                +91 9876543210
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0" />
                9 AM – 7 PM
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Quick Links</h4>
            <ul className="space-y-1 text-sm">
              <li>
                <Link to="/services" className="text-slate-300 hover:text-primary">
                  {t("nav.services")}
                </Link>
              </li>
              <li>
                <Link to="/apply" className="text-slate-300 hover:text-primary">
                  {t("nav.apply")}
                </Link>
              </li>
              <li>
                <Link to="/track" className="text-slate-300 hover:text-primary">
                  {t("nav.track")}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-300 hover:text-primary">
                  {t("nav.contact")}
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-700 mt-8 pt-6 text-center text-slate-400 text-sm">
          © {new Date().getFullYear()} Muktai Xerox. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
