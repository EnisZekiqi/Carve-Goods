'use client'
import { useState } from "react";
import { QueryClient,useQuery,useMutation,QueryClientProvider,useQueryClient } from "@tanstack/react-query";
import { API } from "../api";
import Link from "next/link";
const Profile = () => {

    const {data,isLoading,error}=useQuery({
        queryKey:['profile'],
        queryFn:API.pending_user.getProfile
    })

    const profile = data?data ?? [] : []

    if(isLoading){
        return <div>Loading...</div>
    }

    if(error){
        return <div>Error: {error.message}</div>
    }

    return ( 
        <section className="flex flex-col items-center justify-center gap-4 p-4 border border-amber-100">
            <h1>Welcome</h1>
            <Link href="/profile" className="flex flex-col gap-2 bg-gray-800 p-4 rounded-xl">
                <p className="text-xl font-bold text-white">{profile.user.name}</p>
                <span className="bg-gray-900 text-white text-md font-medium rounded-xl p-2">{profile.user.email}</span>
            </Link>
        </section>
     );
}
 
export default function Page (){
  const [queryClient] = useState(() => new QueryClient());

  return(
    <QueryClientProvider client={queryClient}>
      <Profile />
    </QueryClientProvider>
  )
}
