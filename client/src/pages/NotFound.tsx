import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, FileQuestion } from "lucide-react";
import { Button } from "@/components/ui/button";

export function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <FileQuestion className="h-24 w-24 text-slate-300 mx-auto mb-4" />
        <h1 className="text-4xl font-bold text-dark">404</h1>
        <p className="text-slate-600 mt-2">Page not found.</p>
        <Link to="/" className="inline-block mt-6">
          <Button>
            <Home className="h-4 w-4 mr-2" />
            Back to Home
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}
