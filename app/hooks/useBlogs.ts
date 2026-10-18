import { create } from "zustand";


export const useBlogs = create((set)=>({
    rating:null,

    checkRating :({rating}) =>
    set({
      rating
    }),
}))