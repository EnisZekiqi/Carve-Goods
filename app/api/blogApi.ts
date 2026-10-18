import { z } from 'zod';
import { request } from './apiClient'; 

interface Blogs {
  page: number;
  limit: number;
  search: string;
  sector: string;
}

type action = "increment" | "decrement";

export const BlogSchema = z.object({
  uuid: z.string(),
  name: z.string(),
  description: z.string(),
  sector:z.string(),
  rating:z.number(),
  isLiked: z.boolean().optional().default(false)
});

const PaginatedBlogResponseSchema = z.object({
  success: z.boolean(),
  data: z.array(BlogSchema),
  pagination: z.object({
    page: z.number(),
    limit: z.number(),
    totalBlogs: z.string().or(z.number()), // Handles string count if returned by DB
    totalPages: z.number(),
  }),
});
export type PaginatedBlogResponse = z.infer<typeof PaginatedBlogResponseSchema>;
export type Users = z.infer<typeof BlogSchema>;

// The Final Structured SDK Object
export const apiClient = {
  blogs: {
    // We promise a type-safe array of Doctors instead of any[]
    getAll: async (): Promise<Users[]> => {
      const rawData = await request<unknown>("api/");
      const parsed = z.array(BlogSchema).safeParse(rawData);
      
      if (!parsed.success) {
        console.error("Data validation failed for doctors list", parsed.error);
        return []; // Defensive fallback
      }
      return parsed.data;
    },
    getBlogs: async ({ page, limit, search, sector }: Blogs): Promise<PaginatedBlogResponse | null> => {
      const rawData = await request<unknown>(`api/blogs?page=${page}&limit=${limit}&search=${search}&sector=${sector}`);
      
    const parsed = PaginatedBlogResponseSchema.safeParse(rawData);

    if (!parsed.success) {
      // Look at your console! This error will now disappear.
      console.error("Data validation failed for blogs list", parsed.error);
      return null; 
    }
    
    return parsed.data; // This now holds { success, data, pagination }
  },
  getID: async (id: string) => {
  const data = await request(`api/${id}`);
  return data;
},
toggleRating: async (id: string,action:action) => {
  return await request(`api/${id}/toggle-rating`, {
    method: "PATCH",
    body: JSON.stringify({ action })
  });
},
    },
    create: async (users: Users): Promise<Users> => {
      const rawData = await request<unknown>("api/", {
        method: "POST",
        body: JSON.stringify(users),
      });
      const parsed = BlogSchema.safeParse(rawData);
      return parsed.success ? parsed.data : Promise.reject(new Error("Failed to create doctor"));
    },
 delete: async (id: string) => {
  return await request(`api/${id}`, {
    method: "DELETE",
  });
},

update:async (id:string,users:Users):Promise<Users> => {
  const updatedBlog = await request<unknown>(`api/${id}`,{
    method:"PUT",
    body:JSON.stringify(users)
  });
  const parsed = BlogSchema.safeParse(updatedBlog)
  return parsed.success ? parsed.data :Promise.reject(new Error("Failed to update Blog"))
}
  }
  


