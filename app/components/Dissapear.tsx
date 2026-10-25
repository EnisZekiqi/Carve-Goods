'use client'
import { motion } from "motion/react";
const Dissapear = () => {
             
    return ( 
        
          <section className="site-container py-20 lg:!mx-0 lg:!w-full lg:!max-w-none lg:!px-0 grid h-fit items-center gap-12 py-20 grid-cols-1 lg:grid-cols-2 md:gap-20 lg:py-28">
             <motion.h2
             initial={{opacity:0}}
             whileInView={{opacity:1}}
             transition={{duration:0.3,ease:'linear'}}
             viewport={{ once: true, amount: 0.3 }}
             className="max-w-2xl text-3xl sm:text-4xl text-balance text-start tracking-tighter font-medium text-text md:text-5xl">
              <em className="text-primary-dark/70">Carve Goods</em> is a small e-commerce software studio in Kosovo. Eleven people. One product roadmap brought to you. We take advice from you and bring you the best products on the market.
             </motion.h2>
             <div className="relative lg:col-start-2 min-h-[280px] overflow-hidden border-l border-border pl-8">
          <motion.svg
            aria-hidden="true"
            className="absolute -right-0 top-1/2 h-64 w-64 -translate-y-1/2 rotate-12 text-primary-dark/50"
            viewBox="0 0 50 39"
            fill="none"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.path
              d="M16.4992 2H37.5808L22.0816 24.9729H1L16.4992 2Z"
              stroke="currentColor"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1, ease: "easeInOut", delay: 0.2 }}
            />
            <motion.path
              d="M17.4224 27.102L11.4192 36H33.5008L49 13.0272H32.7024L23.2064 27.102H17.4224Z"
              stroke="currentColor"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1, ease: "easeInOut", delay: 0.6 }}
            />
          </motion.svg>

          <div className="relative flex min-h-[280px] flex-col justify-between">
  <motion.p
  initial={{opacity:0}}
  animate={{opacity:1}}
  transition={{duration:0.3,ease:'linear'}}
  className="text-xs uppercase tracking-[0.25em] text-text-light">
    Studio notes / 01
  </motion.p>

  <div className="mt-auto space-y-5">
    <motion.p
    initial={{opacity:0}}
    whileInView={{opacity:1}}
    viewport={{once:true,amount:0.3}}
    transition={{duration:0.3,ease:'linear',delay:0.15}}
    className="max-w-xs text-lg leading-7 text-text">
      We look for useful things, quiet details, and products worth keeping.
    </motion.p>

    <div className="flex gap-8 text-xs uppercase tracking-[0.18em] text-text-light">
      <motion.span
      initial={{opacity:0}}
      whileInView={{opacity:1}}
      viewport={{once:true,amount:0.3}}
      transition={{duration:0.3,ease:'linear',delay:0.22}}
      >Kosovo</motion.span>
      <motion.span
      initial={{opacity:0}}
      whileInView={{opacity:1}}
      viewport={{once:true,amount:0.3}}
      transition={{duration:0.3,ease:'linear',delay:0.23}}
      >11 people</motion.span>
      <motion.span
      initial={{opacity:0}}
      whileInView={{opacity:1}}
      viewport={{once:true,amount:0.3}}
      transition={{duration:0.3,ease:'linear',delay:0.24}}
      >100+ goods</motion.span>
    </div>
  </div>
</div>
        </div>

        </section>
        
     );
}


 
export default Dissapear;
