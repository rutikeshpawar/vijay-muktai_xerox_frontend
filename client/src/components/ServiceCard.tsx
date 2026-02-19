import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { FileText } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  category: string;
  icon?: React.ReactNode;
  index?: number;
}

export function ServiceCard({
  title,
  description,
  category,
  icon,
  index = 0,
}: ServiceCardProps) {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Card className="h-full flex flex-col">
        <CardContent className="pt-6">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
            {icon ?? <FileText className="h-6 w-6" />}
          </div>
          <span className="text-xs font-medium text-primary">{category}</span>
          <h3 className="mt-1 font-semibold text-dark">{title}</h3>
          <p className="mt-2 text-sm text-slate-600 line-clamp-2">{description}</p>
        </CardContent>
        <CardFooter className="mt-auto pt-0">
          <Link to="/apply" state={{ formType: title }}>
            <Button variant="outline" size="sm" className="w-full">
              {t("applyNow")}
            </Button>
          </Link>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
