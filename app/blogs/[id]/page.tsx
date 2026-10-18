import { API } from "@/app/api";

// 1. Make the parameters map an explicit Promise
export default async function BlogsDetails({ params }: { params: Promise<{ id: string }> }) {
    
    // 2. Await the dynamic parameters array
    const { id } = await params;
    
    // 3. Make the API Call
    const blogs = await API.blogs.getID(id);
    
    console.log("THE BACKEND RETURNED:", blogs); // Check your terminal to see exactly what keys exist!

    return (
        <div style={{ color: 'white', padding: '20px' }}>
            {/* 4. Use optional chaining so undefined data doesn't break the build layout */}
            <h2>{blogs?.name || "No Title Found"}</h2>
            <p>{blogs?.description || "No Description Found"}</p>
            <span>{blogs?.rating || 'NaN'}</span>
        </div>
    );
}