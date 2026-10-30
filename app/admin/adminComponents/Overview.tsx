'use client'

import { ArrowUpRight, LayoutDashboard, LucideIcon, Package, Settings, ShoppingCart, Users, TableOfContents } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const OverviewPanel = () => {
type IntroductionCard = {
  title: string;
  description: string;
  helper: string;
  icon: LucideIcon;
  view: string;
  accent: string;
};

const introductionCards: IntroductionCard[] = [
  {
    title: "Overview",
    description: "A quick read on what is happening across your store.",
    helper: "Start here",
    icon: TableOfContents ,
    view: "Overview",
    accent: "bg-primary/15 text-text",
  },
  {
    title: "Dashboard",
    description: "Your central workspace for keeping the admin area moving.",
    helper: "Workspace",
    icon: LayoutDashboard,
    view: "Dashboard",
    accent: "bg-primary/15 text-text",
  },
  {
    title: "Users",
    description: "Manage customer accounts, access, and account activity.",
    helper: "People",
    icon: Users,
    view: "Users",
    accent: "bg-primary/15 text-text",
  },
  {
    title: "Products",
    description: "Keep your catalog organised, current, and ready to sell.",
    helper: "Catalog",
    icon: Package,
    view: "Products",
    accent: "bg-primary/15 text-text",
  },
  {
    title: "Orders",
    description: "Review incoming orders and keep fulfilment on track.",
    helper: "Fulfilment",
    icon: ShoppingCart,
    view: "Orders",
    accent: "bg-primary/15 text-text",
  },
  {
    title: "Settings",
    description: "Configure the preferences that shape your admin experience.",
    helper: "Preferences",
    icon: Settings,
    view: "Settings",
    accent: "bg-primary/15 text-text",
  },
];

 const router = useRouter();
  const searchParams = useSearchParams();
  const view = searchParams.get("view") ?? "Overview";
    function changeView(nextView: string) {
    router.replace(`/admin/dashboard?view=${nextView}`);
  }
console.log(view)

    return ( 
        <>
       
      <header className="relative mb-8 overflow-hidden rounded-3xl border border-border bg-foreground p-6 shadow-[0_18px_50px_-32px_rgba(38,38,38,0.45)] sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-primary/20 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(var(--app-border)_1px,transparent_1px),linear-gradient(90deg,var(--app-border)_1px,transparent_1px)] bg-size-[42px_42px] opacity-20" />
        <div className="relative max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary-dark">
            Admin workspace
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-text sm:text-4xl">
            Introduction
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-text-light sm:text-base">
            Get familiar with each area of your dashboard. Use the guides below
            to understand what each section does and where to manage it.
          </p>
        </div>
      </header>
     
      <section aria-labelledby="admin-sections-heading">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-text-lighter">
              Your toolkit
            </p>
            <h2
              id="admin-sections-heading"
              className="mt-1 text-xl font-semibold text-text"
            >
              Explore the sections
            </h2>
          </div>
          <p className="hidden text-right text-xs text-text-lighter sm:block">
            Select a card to open its workspace
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {introductionCards.map((card, index) => {
            const Icon = card.icon;
            const isActive = view === card.view;

            return (
              <button
                key={card.title}
                type="button"
                onClick={() => changeView(card.view)}
                aria-pressed={isActive}
                className={`group relative cursor-pointer overflow-hidden rounded-2xl border bg-foreground p-5 text-left shadow-[0_14px_36px_-28px_rgba(38,38,38,0.7)] transition duration-300 hover:-translate-y-1 hover:border-primary-dark/60 hover:shadow-[0_22px_42px_-28px_rgba(107,137,215,0.8)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary-dark/20 ${
                  isActive ? "border-primary-dark/70 ring-2 ring-primary/30" : "border-border"
                }`}
              >
                <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-primary/10 blur-2xl transition duration-300 group-hover:scale-125" />
                <div className="relative flex items-start justify-between gap-4">
                  <span className={`flex h-11 w-11 items-center justify-center rounded-xl group-hover:text-primary-dark ${card.accent}`}>
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-text-lighter transition group-hover:border-primary-dark group-hover:text-primary-dark">
                    <ArrowUpRight size={16} />
                  </span>
                </div>
                <div className="relative mt-6">
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-text-lighter">
                    {String(index + 1).padStart(2, "0")} / {card.helper}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-text transition group-hover:text-primary-dark">
                    {card.title}
                  </h3>
                  <p className="mt-2 min-h-12 text-sm leading-6 text-text-light">
                    {card.description}
                  </p>
                </div>
                <div className="relative mt-5 flex items-center gap-2 border-t border-border pt-4 text-xs font-medium text-primary-dark">
                  <span>{isActive ? "Currently open" : "Open section"}</span>
                  <span className="h-px w-6 bg-primary-dark/50 transition-all group-hover:w-10" />
                </div>
              </button>
            );
          })}
        </div>
      </section>
      
        </>
     );
}
 
export default OverviewPanel;