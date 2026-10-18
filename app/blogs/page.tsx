'use client'

import {useForm} from 'react-hook-form';
import { QueryClient,useQuery,useMutation,QueryClientProvider,useQueryClient } from "@tanstack/react-query";
import { API } from "../api";
import { useState,useMemo } from 'react';
import { PaginatedBlogResponse, Users } from '../api/blogApi';
import { useToast } from '../hooks/useToast';
import Link from 'next/link';
import Profile from '../components/Profile';
import Toast from '../components/Toast';
import { useBlogs } from '../hooks/useBlogs';

 function Blogs() {
interface BadgeConfig {
  bg: string;
  label: string;
  icon: string;
}

type action = "increment" | "decrement";

const queryClient = useQueryClient();
const { register, handleSubmit,reset } = useForm<Users>();
const [blogEdit, setBlogEdit] = useState<Users | null>(null)
const [search,setSearch]=useState('')
const [sector,setSector]=useState('')
const [page,setPage]=useState(1)
const [selectedSearch,setSelectedSearch]=useState('')
const [selectedUuids, setSelectedUuids] = useState<string[]>([]);
const [selectedBlog,setSelectedBlog]=useState('')


 const { data, isLoading, error } = useQuery<PaginatedBlogResponse | null, Error>({
  queryKey: ['blogs', selectedSearch, page, sector],
  // 2. CRITICAL: Pass the missing limit parameter here!
  queryFn: () => API.blogs.getBlogs({ page, limit: 10, search: selectedSearch, sector }),
  placeholderData: (previousData) => previousData,
  staleTime: 60000, 
  gcTime: 300000,
});
const { showToast } = useToast();
const {rating,checkRating} = useBlogs()
// Extract actual array data safely with defaults
const blogList = useMemo(() => data?.data ?? [], [data]);
const pagination = data?.pagination;

const createBlog = async (newBlog: Users) => {
  const res = await fetch('http://localhost:5454/api/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newBlog),
  });
  if (!res.ok) {
    throw new Error('Failed to create blog');
  }
  return res.json();
};

const deleteBlog = async (id: string) => {
  const res = await fetch(`http://localhost:5454/api/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) {
    throw new Error('Failed to delete blog');
  }
  return res.json();
};

const updateBlog = async ({ id, payload }: { id: string; payload: Users }) => {
  const res = await fetch(`http://localhost:5454/api/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    keepalive:true,
  });
  if (!res.ok) {
    throw new Error('Failed to update blog');
  }
  return res.json();
};




const filteredBlogs =  useMemo(() => {
  return [...blogList].sort((a,b)=>b.rating - a.rating)
 },[blogList])

const mutationAdd = useMutation({
  mutationFn: createBlog,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['blogs'] });
     showToast({
      kind: "create",
      message: "Blog created successfully",
    });
  },
});

const mutationDelete = useMutation({
  mutationFn: deleteBlog,
   onMutate: async (targetUuid) => {
    
    await queryClient.cancelQueries({ queryKey: ['blogs'] });

    
    const previousBlogs = queryClient.getQueryData<PaginatedBlogResponse | null>(['blogs', selectedSearch, page, sector]);

    
    queryClient.setQueryData<PaginatedBlogResponse | null>(['blogs', selectedSearch, page, sector], (old) => {
      if (!old) return old;
      
      return {
        ...old,
        // Drill into the 'data' array and FILTER out the item that matches our uuid!
        data: old.data.filter((blog) => blog.uuid !== targetUuid)
      };
    });
    return { previousBlogs }
  },
  onError: (err, targetUuid, context) => {
    if (context?.previousBlogs) {
      queryClient.setQueryData(['blogs', selectedSearch, page, sector], context.previousBlogs);
    }
  },
  // Always refetch after success or error to ensure we are perfectly in sync with the DB
  onSettled: () => {
    queryClient.invalidateQueries({ queryKey: ['blogs'] });
  },
});

const mutationToggleRating = useMutation({
  mutationFn: ({ id, action }: { id: string; action: action }) =>
    API.blogs.toggleRating(id, action),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['blogs'] });
  },
});

const mutationUpdate = useMutation({
  mutationFn: updateBlog,
  onSuccess: (updatedBlog) => {
    setBlogEdit(null);
    reset();
    queryClient.invalidateQueries({ queryKey: ['blogs'] });

    queryClient.setQueryData(['blog', updatedBlog.uuid], updatedBlog);

  },
});

function searchBlogs() {
  setPage(1)
  if (search.trim() === '') {
    setSelectedSearch(search)
  }
  setSelectedSearch(search)
}

const onSubmit = handleSubmit((formData) => {
  if (blogEdit) {
    mutationUpdate.mutate({ id: blogEdit.uuid, payload: formData });
  } else {
    mutationAdd.mutate(formData);
  }
});



const uniqueOptions = useMemo(() => {
const options = filteredBlogs.map((items)=>items.sector)
const uniqueOptions2 = Array.from(new Set(options));
return uniqueOptions2
},[filteredBlogs])


const isBusy = mutationAdd.isPending || mutationUpdate.isPending 

const RATING_MAP :Record<number,BadgeConfig>={
1: { bg: 'bg-blue-500 text-white',   label: 'Growing', icon: '💻' },
2: { bg: 'bg-green-500 text-white',  label: 'Intern ', icon: '🩺' },
3: { bg: 'bg-yellow-500 text-black', label: 'Good',    icon: '💰' },
4: { bg: 'bg-yellow-700 text-black', label: 'Better',    icon: '💰' },
5: { bg: 'bg-yellow-900 text-black', label: 'Fire',    icon: '◄' },
}

const DEFAULT_RATING: BadgeConfig = { bg: 'bg-gray-500 text-white', label: 'General', icon: '📝' };

const tasks = [
  { id: 1, title: "Fix login bug", status: "urgent" },
  { id: 2, title: "Write documentation", status: "low" },
  { id: 3, title: "Upgrade dependencies", status: "medium" },
  { id: 4, title: "Crash reporting setup", status: "urgent" }
];

const TASKS_STATUS_STYLE: Record<string, { bg: string; text: string; label: string }> = {
  urgent: { bg: 'bg-red-500', text: 'text-white', label: 'Urgent' },
  medium: { bg: 'bg-yellow-500', text: 'text-black', label: 'Medium' },
  low: { bg: 'bg-green-500', text: 'text-white', label: 'Low' },
};

const taskStatusMap = Map.groupBy(tasks,(task)=>task.status)
console.log(taskStatusMap.get('urgent'))


const tasksByStatus = Object.groupBy(tasks, (task) => task.status)

const objectTask = Object.entries(tasksByStatus).forEach(([status,groupedTasks])=>{
  const config = TASKS_STATUS_STYLE[status] || {bg:'bg-gray-500',text:'text-white/70',label:"Standard"}
  return config
})

function handleToggleSelect (uuid:string,isChecked:boolean){
 if (isChecked) {
   setSelectedUuids(prev => [...prev,uuid]);
 } else {
 setSelectedUuids(prev => prev.filter((id)=>id !== uuid));
}
}
const blogDetails = filteredBlogs.find((blog)=>blog.uuid === selectedBlog)

const notFound = !isLoading && (!blogList || blogList.length === 0)


const ratingStyle ={
  1: { title: "Created", bg: "bg-green-500" },
  2: { title: "Updated", bg: "bg-blue-500" },
  3: { title: "Deleted", bg: "bg-red-500" },
  4: { title: "Deleted", bg: "bg-red-500" },
  5: { title: "Deleted", bg: "bg-red-500" },
  6: { title: "A", bg: "bg-red-500" },
  7: { title: "B", bg: "bg-red-500" },
  8: { title: "C", bg: "bg-red-500" },
  9: { title: "8", bg: "bg-red-500" },
  10: { title: "Deleted", bg: "bg-red-500" },
};

const ratingChoose = ratingStyle[blogDetails?.rating]

if (isLoading) {
  return 'Loading...'
}
if (error) {
  return 'Error..'
}


  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Profile/>
      {taskStatusMap.get('urgent')?.map((items)=>{
        const {bg,text,label}=TASKS_STATUS_STYLE[items.status]
        return(
          <div className={`${bg} ${text}`}>{items.title}-- {label}</div>
        )
      })}
      <div className="flex flex-col items-start gap-4 p-4">
        <div className="flex items-center gap-4 p-4 m-4">
          <input className='border border-white' type="text" value={search} onChange={(e)=>setSearch(e.target.value)} />
          <select name="" value={sector} id="" onChange={(e)=>setSector(e.target.value)}>
            <option  className='bg-black text-white' value="">All</option>
            {uniqueOptions.map((option)=>
            <option key={option} className='bg-black text-white' value={option}>
              {option}
            </option>
            )}
          </select>
          <button onClick={searchBlogs}>Search</button>
        </div>
        <div className="flex items-start gap-10 p-4">
          <div className='flex flex-col items-start'>
          <h1>Checked Blogs</h1>
          <p>{selectedUuids.length} blogs selected</p>
          {filteredBlogs.filter((blog)=>selectedUuids.includes(blog.uuid)).map((blog)=>(
            <div onClick={()=>{
              setSelectedBlog(blog.uuid)
              checkRating({rating:blog.rating})
            }} key={blog.uuid} className='flex items-center gap-2'>
              <span>{blog.name}</span>
              <button
                type="button"
                onClick={() => {
                  setSelectedUuids(selectedUuids.filter((uuid) => uuid !== blog.uuid));
                }}
                className="text-red-200"
              >
                Uncheck
              </button>
            </div>
          ))} 
        </div>
        {selectedBlog && (
          <div className="flex flex-col items-start gap-4">
            <h2>{blogDetails?.name}</h2>
            <p>{blogDetails?.description}</p>
            <span className={`${ratingChoose.bg}`}>{ratingChoose.title}</span>
          </div>
        )}
        </div>
        {notFound ? 'Blogs not found' : 
        (blogList?.map((items)=>{

          const { bg, label, icon } = RATING_MAP[items.rating] || DEFAULT_RATING;
          return (
            <div key={items.uuid} className={` ${bg} flex items-center gap-2`}>
             <input type="checkbox" checked={selectedUuids.includes(items.uuid)} onChange={(e) => {
               handleToggleSelect(items.uuid, e.target.checked);
             }}/> 
            <Link href={`/blogs/${items.uuid}`} className='text-white'>
              {icon} - {label} - <b>{items.name}</b>
            </Link>
            <button
              type="button"
              onClick={() => {
                setBlogEdit(items);
                reset(items);
              }}
              className="text-yellow-200"
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => mutationDelete.mutate(items.uuid)}
              className="text-red-200"
            >
              Delete Blog
            </button>
            <button
              type="button"
              disabled={mutationToggleRating.isPending}
              onClick={() =>
                mutationToggleRating.mutate({
                  id: items.uuid,
                  action: items.isLiked ? 'decrement' : 'increment',
                })
              }
              className="flex bg-black gap-4 p-2 m-2 text-white flex-col items-center"
            >
              <b>{items.rating}</b>
              {items.isLiked ? 'You rated this, remove it' : 'Rate this'}
            </button>
          </div>
          )
          
        }))
        }
        
        <div className="pagination grid grid-cols-3">
        <button 
          disabled={page === 1} 
          onClick={() => setPage(prev => Math.max(prev - 1, 1))}
          className={`${page === 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          Previous
        </button>
        <span className='text-white/70'>Page {page} of {pagination?.totalPages}</span>
        <button 
          disabled={page >= (pagination?.totalPages || 1)} 
          onClick={() => setPage(prev => prev + 1)}
          className={`${page >= (pagination?.totalPages || 1) ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          Next
        </button>
      </div>
      </div>
      <form onSubmit={onSubmit}>
      <h1>Create Blog / Edit Blog</h1>
  <input {...register("name")} placeholder="Name" />
  <input {...register("description")} placeholder="Description" />
 <input {...register("sector")} placeholder="Sector" />
  <input type="number" {...register("rating")} placeholder="Rating" />

  <button disabled={isBusy} type="submit">
    {blogEdit ? 'Update Blog' : 'Create Blog'}
  </button>
  </form>
  <Toast/>
    </div>
  );
}
export default function Page (){
  const [queryClient] = useState(() => new QueryClient());

  return(
    <QueryClientProvider client={queryClient}>
      <Blogs />
    </QueryClientProvider>
  )
}
