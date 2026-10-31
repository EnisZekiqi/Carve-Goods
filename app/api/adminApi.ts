import { z } from 'zod';
import { request } from './apiClient';

export const adminloginSchema = z.object({
  email:z.email(),
  password:z.string(),
});
export const usersSchema = z.object({
  uuid:z.string(),
  email:z.string(),
  name:z.string(),
  createdAt: z.string().datetime(),
})

export const adminProfile = z.object({
  uuid:z.string(),
  email:z.string(),
  name:z.string(),
  role:z.string(),
})

export type AdminLoginInput = z.infer<typeof adminloginSchema>;
export type AdminProfile =z.infer<typeof adminProfile>;

const PaginatedUsersSchema = z.object({
  success: z.boolean(),
  users: z.array(usersSchema),
  pagination: z.object({
    page: z.number(),
    limit: z.number(),
    total: z.number().or(z.string()).optional(),
    totalPages: z.number().optional(),
  }),
});

export const apiClient = {
  verifyAdmin: {
   loginAdmin: async (email:string,password:string): Promise<unknown> => {
      const rawData = await request<unknown>('api/admin/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });

      return rawData;
    },
    verifyAdmin:async(email:string,code:string):Promise<unknown>=>{
      const rawData = await request<unknown>('api/admin/verify-otp', {
        method: 'POST',
        body: JSON.stringify({ email, code }),
        credentials:'include'
      });

      return rawData;
    },
    logOutAdmin:async():Promise<unknown>=>{
      const rawData = await request<unknown>('api/admin/logout', {
        method: 'POST',
        credentials:'include'
      });
      return rawData;
    },
    getUsers:async(search:string,page:number,limit:number,sortBy:string):Promise<unknown>=>{
     
     const params = new URLSearchParams({
             page: String(page),
             limit: String(limit),
             search,
             sortBy
           });    
           const rawData = await request<unknown>(
             `api/admin/users?${params.toString()}`,
           );
           
         const parsed = PaginatedUsersSchema.safeParse(rawData);
     
         if (!parsed.success) {
           console.error("Data validation failed for products list", parsed.error);
           throw new Error(`Products response validation failed: ${parsed.error.message}`);
         }
         
       return parsed.data;
    },
    getAdmin:async():Promise<unknown>=>{
      const rawData = await request<unknown>('api/admin/settings',{
        method:'GET',
         credentials:'include'
      })
      return rawData;
    },
    editEmail:async(currentPassword:string,newEmail:string):Promise<unknown>=>{
      const rawData = await request<unknown>('api/admin/settings/email',{
        method:'PATCH',
         body: JSON.stringify({ currentPassword, newEmail }),
        credentials:'include'
      })
      return rawData;
    },
    editPassword:async(currentPassword:string,newPassword:string):Promise<unknown>=>{
      const rawData = await request<unknown>('api/admin/settings/password',{
        method:'PATCH',
        body:JSON.stringify({currentPassword,newPassword}),
        credentials:'include'
      })
      return rawData
    },
    getDashboard:async():Promise<unknown>=>{
      const rawData = await request<unknown>('api/admin/dashboard',{
        method:'GET',
        credentials:'include'
      })
      return rawData
    }
    }
}
