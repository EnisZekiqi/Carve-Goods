'use client'
import { motion } from "motion/react";
import { useState } from "react";
import { API } from "../api";
import Toast from "./Toast";
import { useToast } from "../hooks/useToast";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Footer = () => {

     const [name,setName]=useState('')   
    const [email,setEmail]=useState('')
        const pathname = usePathname();
    
    const { showToast } = useToast();
    
const isFilled =
  name.trim() !== '' && email.trim() !== '' && email.includes('@') && email.includes('.com');

async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault()

  const payload = {
    name,email
  }

 try {
   const result = await API.pending_user.sendEmail(payload)
   showToast({
        kind: "create",
      message: "Email send successfully",
    });
  setName('')
  setEmail('')
  return result
 } catch (error) {
  console.log(error)
  showToast({
      kind: 'error',
      message: 'Unable to subscribe. Please try again.',
    });
 }
 
}

   return (
  <footer className={`  ${pathname !== '/' ? 'hidden':'block'} w-full overflow-hidden bg-foreground pt-20`}>
    <div className="px-0 mx-0 lg:!site-container  grid grid-cols-1 gap-0 justify-items-center md:grid-cols-2">
      
      <div className="relative w-full overflow-hidden text-center md:col-span-2">
        <div className="relative isolate col-span-full h-36 overflow-hidden md:h-44">
  <motion.div
  initial={{opacity:0}}
  whileInView={{opacity:1}}
  transition={{duration:0.3,ease:'linear'}}
  viewport={{once:true,amount:0.25}}
  style={{ WebkitTextStroke: "1.5px var(--color-primary-dark)" }}
  className="pointer-events-none absolute inset-x-0 opacity-60 bottom-[-0.26em] z-0 w-full text-center text-[clamp(3.5rem,16vw,11rem)] font-medium leading-none tracking-[-0.06em] text-transparent"
>
  Carve Goods
</motion.div>

  <motion.div
    initial={{ opacity: 1, y: 0 }}
    whileInView={{ opacity: 0, y: "72%" }}
    transition={{
      duration: 1,
      delay: 0.15,
      ease: [0.22, 1, 0.36, 1],
    }}
    viewport={{ once: true, amount: 0.35 }}
    className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[78%] bg-gradient-to-b from-foreground via-foreground/95 to-transparent blur-[14px]"
  />
</div>
                  
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 0, y: '72%' }}
          transition={{
            duration: 1,
            delay: 0.15,
            ease: [0.22, 1, 0.36, 1],
          }}
          viewport={{ once: true, amount: 0.35 }}
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[78%] bg-gradient-to-b from-foreground via-foreground/95 to-transparent blur-[14px]"
        />
        
      </div>

      <div className="navigation z-20 relative hidden md:grid grid-cols-3 justify-items-center overflow-hidden p-8 border-t-1 border-r-1 border-border/80 w-full gap-4">
        <div className="absolute left-1/5 top-[70%] h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl" />
        <motion.div
        initial={{opacity:0}}
        whileInView={{opacity:1}}
        transition={{duration:0.35,delay:0.12,ease:'linear'}}
        viewport={{once:true,amount:0.35}}
        className="flex flex-col items-start uppercase gap-4">
          <h2 className="text-text-light text-sm">Navigation</h2>
          <Link href="/" className="text-sm text-text hover:text-text-light">Home</Link>
          <Link href="/products" className="text-sm text-text hover:text-text-light">Shop</Link>
          <Link href="/blogs" className="text-sm text-text hover:text-text-light">Journal</Link>
        </motion.div>
        <motion.div
        initial={{opacity:0}}
        whileInView={{opacity:1}}
        transition={{duration:0.35,delay:0.17,ease:'linear'}}
        viewport={{once:true,amount:0.35}}
        className="flex flex-col items-start uppercase gap-4">
          <h2 className="text-text-light text-sm">Legal</h2>
          <a href="/privacy" className="text-sm text-text hover:text-text-light">Privacy Policy</a>
          <a href="/terms" className="text-sm text-text hover:text-text-light">Terms of Service</a>
          <a href="/returns" className="text-sm text-text hover:text-text-light">Returns</a>
        </motion.div>
        <motion.div
        initial={{opacity:0}}
        whileInView={{opacity:1}}
        transition={{duration:0.35,delay:0.23,ease:'linear'}}
        viewport={{once:true,amount:0.35}}
        className="flex flex-col items-start uppercase gap-4">
          <h2 className="text-text-light text-sm">Follow</h2>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="text-sm text-text hover:text-text-light">Instagram</a>
          <a href="https://www.tiktok.com/" target="_blank" rel="noreferrer" className="text-sm text-text hover:text-text-light">TikTok</a>
          <a href="https://www.pinterest.com/" target="_blank" rel="noreferrer" className="text-sm text-text hover:text-text-light">Pinterest</a>
          <a href="https://www.youtube.com/" target="_blank" rel="noreferrer" className="text-sm text-text hover:text-text-light">YouTube</a>
        </motion.div>
      </div>

      <div className="subscribe relative  w-full border-t border-border/80 flex flex-col p-8 gap-8 overflow-hidden items-start">
       <div className="absolute -right-4 top-1/5 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl" />
       <motion.div 
       initial={{opacity:0}}
        whileInView={{opacity:1}}
        transition={{duration:0.35,delay:0.1,ease:'linear'}}
        viewport={{once:true,amount:0.35}}
       className="flex items-center gap-4">
        <span className="rounded-full bg-text p-2 text-sm font-light uppercase text-foreground">
            <svg
              width="24"
              height="auto"
              viewBox="0 0 50 39"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="fill-foreground"
            >
              <path d="M16.4992 2H37.5808L22.0816 24.9729H1L16.4992 2Z" />
              <path d="M17.4224 27.102L11.4192 36H33.5008L49 13.0271H32.7024L23.2064 27.102H17.4224Z" />
            </svg>
          </span>
         <h1 className="text-md  text-text uppercase">Carve Goods</h1>
       </motion.div>
       <motion.h1 
       initial={{opacity:0}}
        whileInView={{opacity:1}}
        transition={{duration:0.35,delay:0.14,ease:'linear'}}
        viewport={{once:true,amount:0.35}}
       className="text-2xl sm:text-3xl text-text font-medium">Write Us In Newsletter</motion.h1>
       <motion.form 
       onSubmit={handleSubmit}
       initial={{opacity:0}}
        whileInView={{opacity:1}}
        transition={{duration:0.35,delay:0.2,ease:'linear'}}
        viewport={{once:true,amount:0.35}}
       className="flex flex-col items-start gap-8 w-full pr-4 mt-4">
        <input type="text" value={name} onChange={(event)=>setName(event.target.value)} className="text-text border-b border-border/80 focus:outline-0 focus:border-text-light w-full" placeholder="YOUR NAME" />
        <input type="text" value={email} onChange={(event)=>setEmail(event.target.value)} className="text-text border-b border-border/80 focus:outline-0 focus:border-text-light w-full" placeholder="YOUR EMAIL" />
      <motion.div 
        initial={{opacity:0}}
        whileInView={{opacity:1}}
        transition={{duration:0.35,delay:0.23,ease:'linear'}}
        viewport={{once:true,amount:0.35}}
        className="flex items-center gap-4 pb-4">
            <button type="submit" disabled={!isFilled} className="text-background bg-text text-xs cursor-pointer disabled:bg-text-light disabled:text-foreground  transition-all duration-300 rounded-full p-3 uppercase">
                Subscribe
            </button>
            <p className="text-xs text-text-light uppercase text-balance w-[50%]">We respect your inbox. No spam, just valuable updates.</p>
        </motion.div>
       </motion.form>
        
      </div> 
    </div>

    <div className="site-container flex flex-row items-center justify-between border-t border-border/80 py-4">
      <p className="text-sm text-text-light uppercase">
        {new Date().getFullYear()} Carve Goods | All Rights
      </p>
      <p className="text-sm text-text uppercase">Built By | Enis Zekiqi</p>
    </div>
    <Toast/>
  </footer>
);
}
 
export default Footer;
