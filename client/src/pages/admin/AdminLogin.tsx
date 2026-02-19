import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthStore } from "@/store/authStore";
import { authApi } from "@/lib/api";

const schema = z.object({
  username: z.string().min(1, "Required"),
  password: z.string().min(1, "Required"),
});

type FormData = z.infer<typeof schema>;

export function AdminLogin() {
  const navigate = useNavigate();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [loading, setLoading] = useState(false);

  const form = useForm<FormData>({
    defaultValues: { username: "", password: "" },
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const res = await authApi.login(data.username, data.password);
      const { token, admin } = res.data;
      setAuth(token, {
        id: admin.id,
        username: admin.username,
        shopName: admin.shopName,
        ownerName: admin.ownerName,
      });
      toast.success("Logged in");
      navigate("/admin");
    } catch (e: unknown) {
      const msg = e && typeof e === "object" && "response" in e
        ? (e as { response?: { data?: { error?: string } } }).response?.data?.error
        : "Login failed";
      toast.error(msg || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark px-4">
      <motion.div
        className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-800/80 p-8 shadow-xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold text-white text-center">
          <span className="text-primary">Muktai</span> Admin
        </h1>
        <p className="text-slate-400 text-center mt-2">Sign in to dashboard</p>
        <form onSubmit={form.handleSubmit(onSubmit)} className="mt-8 space-y-4">
          <div>
            <Label className="text-slate-300">Username</Label>
            <Input
              {...form.register("username")}
              className="mt-1 bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
              autoComplete="username"
            />
            {form.formState.errors.username && (
              <p className="text-red-400 text-sm mt-1">{form.formState.errors.username.message}</p>
            )}
          </div>
          <div>
            <Label className="text-slate-300">Password</Label>
            <Input
              type="password"
              {...form.register("password")}
              className="mt-1 bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
              autoComplete="current-password"
            />
            {form.formState.errors.password && (
              <p className="text-red-400 text-sm mt-1">{form.formState.errors.password.message}</p>
            )}
          </div>
          <Button
            type="submit"
            className="w-full gradient-btn"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </form>
      </motion.div>
    </div>
  );
}
