import { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { useAuthStore } from "@/store/authStore";
import { useAppStore } from "@/store/appStore";
import i18n from "@/lib/i18n";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { Home } from "@/pages/Home";
import { Services } from "@/pages/Services";
import { Apply } from "@/pages/Apply";
import { Track } from "@/pages/Track";
import { Contact } from "@/pages/Contact";
import { AdminLogin } from "@/pages/admin/AdminLogin";
import { AdminLayout } from "@/pages/admin/AdminLayout";
import { Dashboard } from "@/pages/admin/Dashboard";
import { AllRequests } from "@/pages/admin/AllRequests";
import { Customers } from "@/pages/admin/Customers";
import { AutoFillTool } from "@/pages/admin/AutoFillTool";
import { FormsLibrary } from "@/pages/admin/FormsLibrary";
import { Analytics } from "@/pages/admin/Analytics";
import { Settings } from "@/pages/admin/Settings";
import { NotFound } from "@/pages/NotFound";

function SyncLanguage() {
  const language = useAppStore((s) => s.language);
  useEffect(() => {
    i18n.changeLanguage(language);
  }, [language]);
  return null;
}

function ProtectedAdmin({ children }: { children: React.ReactNode }) {
  const isAuth = useAuthStore((s) => s.isAuthenticated());
  if (!isAuth) return <Navigate to="/admin/login" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <ErrorBoundary>
      <SyncLanguage />
      <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
      <Routes>
        <Route path="/" element={<><Navbar /><Home /><Footer /></>} />
        <Route path="/services" element={<><Navbar /><Services /><Footer /></>} />
        <Route path="/apply" element={<><Navbar /><Apply /><Footer /></>} />
        <Route path="/track" element={<><Navbar /><Track /><Footer /></>} />
        <Route path="/contact" element={<><Navbar /><Contact /><Footer /></>} />

        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={
            <ProtectedAdmin>
              <AdminLayout />
            </ProtectedAdmin>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="requests" element={<AllRequests />} />
          <Route path="customers" element={<Customers />} />
          <Route path="autofill" element={<AutoFillTool />} />
          <Route path="forms" element={<FormsLibrary />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        <Route path="*" element={<><Navbar /><NotFound /><Footer /></>} />
      </Routes>
    </ErrorBoundary>
  );
}
