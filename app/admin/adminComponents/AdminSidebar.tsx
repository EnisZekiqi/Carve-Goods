'use client'

import { API } from "@/app/api";
import { LayoutDashboard, LogOutIcon, Package, Settings, ShoppingCart, LucideIcon,TableOfContents, Users } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

type sideBar = {
    id:number,
  title: string;
  description: string;
  icon: LucideIcon;
  url: string;
};

const AdminSidebar = () => {

    const sidebarItems:sideBar[] = [
        {
            id: 0,
            title: "Overview",
            description: "Overview of your admin activity",
            icon: TableOfContents ,
            url: "/",
        },
        {
            id: 1,
            title: "Dashboard",
            description: "Overview of your admin activity",
            icon: LayoutDashboard,
            url: "/admin",
        },
        {
            id: 2,
            title: "Users",
            description: "Manage user accounts",
            icon: Users,
            url: "/admin/users",
        },
        {
            id: 3,
            title: "Products",
            description: "Manage your product catalog",
            icon: Package,
            url: "/admin/products",
        },
        {
            id: 4,
            title: "Orders",
            description: "View and manage orders",
            icon: ShoppingCart,
            url: "/admin/orders",
        },
        {
            id: 5,
            title: "Settings",
            description: "Configure admin preferences",
            icon: Settings,
            url: "/admin/settings",
        },
    ];
    const router = useRouter();
  const searchParams = useSearchParams();
const view = searchParams.get("view") 
    function changeView(nextView: string) {
    router.replace(`/admin/dashboard?view=${nextView}`);
  }

  function handleLogoutAdmin() {
        API.admin.logOutAdmin().then((response) => {
              console.log("Logged out successfully:", response);
              router.push('/');
          }).catch((error) => {
              console.error("Error logging out:", error);
          });
      }

    return ( 
        <section className="bg-background flex flex-col items-start gap-4 h-screen">
            <Link href="/" aria-label="Carve Goods home"  className="shrink-0 flex items-center gap-1 pb-4 border-b border-border w-full">
            <svg width="30" height="auto" viewBox="0 0 50 39" fill="none" xmlns="http://www.w3.org/2000/svg" className="fill-text">
            <path d="M16.4992 2H37.5808L22.0816 24.9729H1L16.4992 2Z" />
            <path d="M17.4224 27.102L11.4192 36H33.5008L49 13.0272H32.7024L23.2064 27.102H17.4224Z" />
            </svg>
            <h3 className="text-sm font-medium text-text uppercase">Carve Goods</h3>  
             </Link>
            <div className="flex flex-col items-start justify-between h-full w-full">
                <div className="space-y-3">
                {sidebarItems.map((items)=>(
                <button
                    onClick={()=>changeView(items.title)}
                    className={`flex w-full items-center gap-3 cursor-pointer rounded-xl px-3 py-2.5 text-sm transition ${
                        view === items.title 
                        ? "bg-primary/15 text-primary-dark"
                        : "text-text-light hover:bg-foreground hover:text-text"
                    }`}
                    >
                    <items.icon size={18} strokeWidth={1.3} />
                    <span>{items.title}</span>
                    </button>
            ))}
            </div>
            <div className="border-t border-border pt-4 w-full">
             <button onClick={handleLogoutAdmin} className="text-text cursor-pointer p-2 hover:bg-red-500/30 hover:text-red-200 rounded-lg transition-all duration-300 text-sm font-light w-full flex items-center gap-1 text-center"><LogOutIcon size={18}/> Log Out</button>
            </div>
            </div>
        </section>
     );
}
 
export default AdminSidebar;