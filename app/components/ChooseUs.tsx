'use client'
import { motion, useReducedMotion } from "motion/react";
import MagicRings from '@/components/MagicRings';
import { useTheme } from "../hooks/useTheme";
const ChooseUs = () => {
    const reduceMotion = useReducedMotion();
    const theme = useTheme((state) => state.theme);

    return ( 
       <section className="site-container py-20 lg:!mx-0 lg:!w-full lg:!max-w-none lg:!px-0">
         <motion.section
           initial={reduceMotion ? "visible" : "hidden"}
           whileInView="visible"
           viewport={{ once: true, amount: 0.35 }}
           variants={{
             hidden: { opacity: 0 },
             visible: {
               opacity: 1,
               transition: { staggerChildren: reduceMotion ? 0 : 0.12, delayChildren: reduceMotion ? 0 : 0.08 },
             },
           }}
           className="relative isolate flex h-[320px] w-full items-center justify-center overflow-hidden rounded-lg border border-border/50 bg-foreground shadow-sm"
         >
           
           <motion.div
             variants={{
               hidden: { opacity: 0, scale: reduceMotion ? 1 : 1.04 },
               visible: { opacity: 0.9, scale: 1, transition: { duration: reduceMotion ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] } },
             }}
             className="absolute inset-0 z-0 h-full w-full"
           >
             <MagicRings
               color="#bbc9ed"
               colorTwo="#6b89d7"
               
               motion="pulse"
               ringCount={9}
               speed={1}
               lineThickness={2}
               glow={1}
               hoverScale={1.2}
               clickBurst
                taper={1.2}
               baseRadius={0.17}
               radiusStep={0.18}
             />
           </motion.div>
            <div className="absolute bottom-6 left-5 z-10 flex flex-col items-start gap-1 sm:bottom-8 sm:left-8">
                <motion.h2
                  variants={{ hidden: { opacity: 0, y: reduceMotion ? 0 : 12 }, visible: { opacity: 1, y: 0 } }}
                  transition={{ duration: reduceMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="text-text text-2xl font-semibold leading-tight sm:text-3xl"
                >Your E-Commerce</motion.h2>
                <motion.p
                  variants={{ hidden: { opacity: 0, y: reduceMotion ? 0 : 12 }, visible: { opacity: 1, y: 0 } }}
                  transition={{ duration: reduceMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="text-text-light text-xl font-medium leading-tight sm:text-3xl"
                >partner</motion.p>
            </div>
            <motion.div
              variants={{ hidden: { opacity: 0, scale: reduceMotion ? 1 : 0.88 }, visible: { opacity: 1, scale: 1 } }}
              transition={{ duration: reduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="absolute z-10"
            >
                 <svg width="68" height="auto" viewBox="0 0 50 39" fill="none" xmlns="http://www.w3.org/2000/svg" className="fill-text dark:fill-[#f5f5f5]">
                <path d="M16.4992 2H37.5808L22.0816 24.9729H1L16.4992 2Z" />
                <path d="M17.4224 27.102L11.4192 36H33.5008L49 13.0272H32.7024L23.2064 27.102H17.4224Z" />
              </svg>
            </motion.div>
            <motion.div
              variants={{ hidden: { opacity: 0, y: reduceMotion ? 0 : 8 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: reduceMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-5 top-5 z-10 text-right text-xs font-medium uppercase text-text-lighter sm:bottom-8 sm:right-8 sm:top-auto sm:text-sm"
            >since 2024 with you</motion.div>
        </motion.section>
       </section>
     );
}
 
export default ChooseUs;
