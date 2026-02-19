import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

type SettingsForm = {
  shopName: string;
  ownerName: string;
  phone: string;
  address: string;
};

export function Settings() {
  const [saving, setSaving] = useState(false);
  const form = useForm<SettingsForm>({
    defaultValues: {
      shopName: "Muktai Xerox",
      ownerName: "",
      phone: "9876543210",
      address: "Osmanabad, Maharashtra",
    },
  });

  const onSave = async (data: SettingsForm) => {
    setSaving(true);
    try {
      // In a full app you'd call PATCH /api/admin/settings
      await new Promise((r) => setTimeout(r, 500));
      toast.success("Settings saved");
    } catch {
      toast.error("Failed to save");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-dark">Settings</h2>

      <Card>
        <CardHeader>
          <h3 className="font-semibold text-dark">Shop details</h3>
        </CardHeader>
        <CardContent>
          <form onSubmit={form.handleSubmit(onSave)} className="space-y-4 max-w-md">
            <div>
              <Label>Shop name</Label>
              <Input {...form.register("shopName")} className="mt-1" />
            </div>
            <div>
              <Label>Owner name</Label>
              <Input {...form.register("ownerName")} className="mt-1" />
            </div>
            <div>
              <Label>Phone</Label>
              <Input {...form.register("phone")} className="mt-1" />
            </div>
            <div>
              <Label>Address</Label>
              <Input {...form.register("address")} className="mt-1" />
            </div>
            <Button type="submit" disabled={saving}>
              {saving ? "Saving..." : "Save"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h3 className="font-semibold text-dark">Change password</h3>
        </CardHeader>
        <CardContent>
          <p className="text-slate-600 text-sm">
            Password change can be implemented via a dedicated API (e.g. PATCH /api/auth/password) and form.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
