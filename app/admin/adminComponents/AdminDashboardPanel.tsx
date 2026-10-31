'use client'
import { API } from "@/app/api";
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import { useState } from "react";

const AdminDashboardPanel = () => {

    const {data,isLoading,error}=useQuery({
        queryKey:['dashboard'],
        queryFn:()=>API.admin.getDashboard(),
        staleTime: 5 * 60 * 1000, // 5 minutes
        gcTime: 30 * 60 * 1000,
    })

const profile = data?.result?.safeAdmin ?? null 
const totalInformation = data?.result?.stats ?? null
const gatherData = Object.entries(totalInformation ?? {}).map(([key, value]) => ({ key, value }))
const email = data?.result?.emails ?? null

  if (isLoading) {
        return 'Loading...'
    }

    if (error) {
        return 'Try Again , problem has accoured !'
    }


    return ( 
       <>
  {/* Header */}
  <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
    <div>
      <h1 className="text-3xl font-semibold tracking-tight text-text">Dashboard</h1>
      <p className="text-text-light text-sm mt-1">
        Overview of your stats, user activity, and product notification lists.
      </p>
    </div>
    <div className="flex items-center gap-3 bg-card border border-border px-4 py-2 rounded-xl shadow-sm">
      <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
      <div className="text-right">
        <p className="text-xs font-semibold text-text">{profile.name}</p>
        <span className="text-[10px] uppercase font-bold text-primary-dark tracking-wider">{profile.role}</span>
      </div>
    </div>
  </div>

  {/* Bento Grid Stats & Info */}
  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
    {gatherData.map((stats, idx) => (
      <div key={idx} className="bg-linear-150 from-background to-foreground border border-border p-5 rounded-2xl shadow-sm flex flex-col justify-between">
        <span className="text-text-light text-xs font-medium uppercase tracking-wider">
          {stats.key.split(/(?=[A-Z])/).join(" ")}
        </span>
        <h2 className="text-primary-dark text-3xl font-bold mt-3">{stats.value}</h2>
      </div>
    ))}
  </div>

  {/* Emails Table Section */}
  <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
    <div className="p-6 border-b border-border flex justify-between items-center">
      <div>
        <h3 className="text-base font-semibold text-text">Subscriber Notifications</h3>
        <p className="text-text-lighter text-xs mt-0.5">Users opted-in for the latest product updates.</p>
      </div>
      <span className="bg-primary-dark/10 text-primary-dark text-xs px-2.5 py-1 rounded-full font-medium">
        {email.length} Total
      </span>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-background/50 border-b border-border text-xs uppercase tracking-wider text-text-light">
          <tr>
            <th className="px-6 py-3.5 font-semibold">Name</th>
            <th className="px-6 py-3.5 font-semibold">Email Address</th>
            <th className="px-6 py-3.5 font-semibold">Subscriber ID</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {email.map((item: any, idx: number) => (
            <tr key={idx} className="hover:bg-background/40 transition-colors">
              <td className="px-6 py-4 font-medium text-text">{item.name}</td>
              <td className="px-6 py-4 text-text-light">{item.email}</td>
              <td className="px-6 py-4 font-mono text-xs text-text-lighter">{item.uuid}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
</>
     );
}
 
export default function Page (){
  const [queryClient] = useState(() => new QueryClient());

  return(
    <QueryClientProvider client={queryClient}>
      <AdminDashboardPanel />
    </QueryClientProvider>
  )
}