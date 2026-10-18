import { apiClient as apiBlogs } from "./blogApi";
import {apiClient as apiPending_User} from './registerUser'
import {apiClient as apiProducts} from './productsApi'
export const API = {
  blogs: apiBlogs.blogs,
  pending_user:apiPending_User.pending_user,
  products:apiProducts.products
};