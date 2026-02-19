import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import toast from "react-hot-toast";

export function Contact() {
  const { t } = useTranslation();
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Please enter your name");
      return;
    }
    const whatsappText = `Hi Muktai Xerox,%0A%0AName: ${encodeURIComponent(name)}%0AMessage: ${encodeURIComponent(message || "No message")}`;
    window.open(`https://wa.me/919876543210?text=${whatsappText}`, "_blank");
    toast.success("Opening WhatsApp");
    setName("");
    setMessage("");
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <motion.h1
          className="text-3xl font-bold text-dark text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {t("contactTitle")}
        </motion.h1>
        <p className="text-center text-slate-600 mt-2">{t("contactSubtitle")}</p>

        <div className="mt-12 grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <motion.div
            className="rounded-xl bg-dark text-white p-8"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="font-semibold text-lg text-primary mb-4">Muktai Xerox</h3>
            <ul className="space-y-4 text-slate-300">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                <span>Osmanabad, Maharashtra, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-primary" />
                <a href="tel:+919876543210" className="hover:text-white">+91 9876543210</a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-5 w-5 shrink-0 text-primary" />
                <span>9 AM – 7 PM</span>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="h-5 w-5 shrink-0 text-primary" />
                <span>{t("priceRange")}: ₹50 onwards</span>
              </li>
            </ul>
            <a
              href="https://wa.me/919876543210?text=Hi+Muktai+Xerox"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex mt-6"
            >
              <Button className="bg-[#25D366] hover:bg-[#20BD5A]">
                WhatsApp
              </Button>
            </a>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="font-semibold text-dark mb-4">{t("sendMessage")}</h3>
            <div className="space-y-4">
              <div>
                <Label>{t("name")}</Label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="focus-ring mt-1"
                />
              </div>
              <div>
                <Label>{t("message")}</Label>
                <Textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Your query..."
                  rows={4}
                  className="mt-1"
                />
              </div>
              <Button type="submit">{t("submit")}</Button>
            </div>
          </motion.form>
        </div>
      </div>
    </div>
  );
}
