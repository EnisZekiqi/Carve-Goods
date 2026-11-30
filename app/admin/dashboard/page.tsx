"use client";

import { AnimatePresence, motion } from "motion/react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import OverviewPanel from "../adminComponents/Overview";
import UsersPanel from "../adminComponents/Users";
import SettingsPanel from "../adminComponents/Settings";
import AdminDashboardPanel from "../adminComponents/AdminDashboardPanel";
import AdminProducts from "../adminComponents/AdminProducts";


function SectionPlaceholder({ title }: { title: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-border bg-foreground/60 p-6 text-sm text-text-light">
      The {title.toLowerCase()} workspace is ready for its management tools.
    </div>
  );
}

export default function AdminDashboard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const view = searchParams.get("view") ?? "Overview";
  

  return (
    <div className="mx-auto w-full max-w-7xl">
    

      <AnimatePresence mode="wait">
        <motion.section
          key={view}
          aria-live="polite"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="mt-8"
        >
          {view === "Users" && <UsersPanel />}
          {view === "Settings" && <SettingsPanel />}
          {view === "Overview" && <OverviewPanel />}
          {view.startsWith("Dashboard") && <AdminDashboardPanel />}
          {view === "Products" && <AdminProducts/>}
          {view === "Orders" && <SectionPlaceholder title="Orders" />}
        </motion.section>
      </AnimatePresence>
    </div>
  );
}
