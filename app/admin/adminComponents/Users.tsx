'use client'
import { API } from "@/app/api";
import { QueryClient, QueryClientProvider,useQuery, useQueryClient } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, RotateCcw, Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
const Users = () => {
    
    const [page,setPage]=useState(1)
const searchParams = useSearchParams();
const selectedSearch = searchParams.get("search_query") ?? ""
const [search,setSearch]=useState(selectedSearch)
const selectedSort = searchParams.get("sort") ?? "asc"
const [sortBy,setSortBy]=useState(selectedSort)

    const {data:response,isLoading,error}=useQuery({
        queryKey:['users',selectedSearch,page,sortBy],
        queryFn:()=>API.admin.getUsers(selectedSearch,page,10,selectedSort),
        staleTime: 5 * 60 * 1000, // 5 minutes
        gcTime: 30 * 60 * 1000,
    })
const users = response?.users ?? [];
const pageDetails =response?.pagination ?? []

    const router = useRouter()

    function searchProducts() {
  const params = new URLSearchParams();
 
  params.set("view", "Users");

  if (search.trim()) {
    params.set("search_query", search.trim());
  }

  params.set("sort", sortBy);
  setPage(1);
  router.replace(`/admin/dashboard?${params.toString()}`);
}
function resetFilters() {
  setSearch("");
  setPage(1);

  router.replace("/admin/dashboard?view=Users");
}

    if (isLoading) {
        return 'Loading...'
    }

    if (error) {
        return 'Try Again , problem has accoured !'
    }

    return ( 
        <>
       <div className="mb-6">
        <h1 className="text-3xl font-semibold">Users</h1>
        <p className="text-text-light text-sm mt-1">
         Check every user who is trying to see the products 
        </p>
        <div className="flex flex-col items-start gap-4 mt-6">
            <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-2">
                    <input type="text" placeholder="Search Users" value={search} onChange={(e)=>setSearch(e.target.value)} className="w-full z-[100] rounded-xl border border-border bg-foreground/70 px-4 py-3 text-sm text-text outline-none transition placeholder:text-text-lighter focus:border-primary-dark focus:ring-4 focus:ring-primary-dark/15 disabled:opacity-60" />
                <select value={sortBy} onChange={(e)=>setSortBy(e.target.value)} className="rounded-xl border border-border bg-foreground/70 px-4 py-3 text-sm text-text outline-none"  id="">
                <option className="bg-foreground text-text" value="asc">A-Z</option>
                <option className="bg-foreground text-text" value="desc">Z-A</option>
                </select>
                </div>
                <div className="flex items-center gap-2">
                    <button onClick={searchProducts} className="px-4 py-2 bg-primary-dark flex items-center gap-1 text-sm text-text rounded-xl cursor-pointer hover:bg-primary-dark/70 transition-all duration-300"><Search size={18}/> Apply Filters</button>
                <button onClick={resetFilters} className="bg-text text-foreground px-4 py-2 rounded-xl cursor-pointer text-sm flex items-center gap-1 hover:bg-text/70 transition-all duration-300"><RotateCcw size={18} /> Reset Filters</button>
                </div>
            </div>
            <div className="mt-8 overflow-x-auto rounded-2xl border border-border bg-foreground">
      <table className="w-full min-w-6xl text-left text-sm">
        <caption className="sr-only">
          Registered users
        </caption>

        <thead className="border-b border-border bg-background/60 text-xs uppercase tracking-wider text-text-light">
          <tr>
            <th scope="col" className="px-5 py-4 font-medium">
              Name
            </th>
            <th scope="col" className="px-5 py-4 font-medium">
              Email
            </th>
            <th scope="col" className="px-5 py-4 font-medium">
              User ID
            </th>
            <th scope="col" className="px-5 py-4 font-medium">
              Joined
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-border">
          {users.map((user:any) => (
            <tr
              key={user.uuid}
              className="transition hover:bg-background/60"
            >
              <td className="px-5 py-4 font-medium text-text">
                {user.name}
              </td>
              <td className="px-5 py-4 text-text-light">
                {user.email}
              </td>
              <td className="px-5 py-4 font-mono text-xs text-text-light">
                {user.uuid}
              </td>
              <td className="px-5 py-4 text-text-light">
                {new Date(user.createdAt).toLocaleDateString()}
              </td>
            </tr>
          ))}

          {!isLoading && users.length === 0 && (
            <tr>
              <td
                colSpan={4}
                className="px-5 py-10 text-center text-text-light"
              >
                No users found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
    <div className="flex justify-between w-full items-center">
       <div className="space-y-2">
         <p className="text-xs text-text-lighter">Total Users : <em>{pageDetails.total}</em></p>
        <p className="text-xs text-text-lighter">Current Page : <em>{page}</em> </p>
       </div>
        <div className="space-x-2">
        <button onClick={()=>setPage(prev => prev - 1)} disabled={page === 1} className="bg-background disabled:opacity-50 p-2 rounded-xl border border-border cursor-pointer hover:bg-background/70 transition-all duration-300"><ChevronLeft /></button>
        <button onClick={()=>setPage(prev => prev + 1)} disabled={page === pageDetails.totalPages} className="bg-background disabled:opacity-50 p-2 rounded-xl border border-border cursor-pointer hover:bg-background/70 transition-all duration-300"><ChevronRight /></button>
        </div>
      </div>
        </div>
      </div>
        </>
     );
}
 
export default function Page (){
  const [queryClient] = useState(() => new QueryClient());

  return(
    <QueryClientProvider client={queryClient}>
      <Users />
    </QueryClientProvider>
  )
}