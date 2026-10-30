'use client'
import { useState,useEffect,useRef } from "react";
import { AnimatePresence, motion, useInView,useReducedMotion,animate,useMotionTemplate,useMotionValue } from "motion/react";
import { ChartNoAxesColumn, Handshake, Rocket, Sparkle, Zap } from "lucide-react";

const products = [
  { z:10, 
    title: "Built for growth",
    icon: <ChartNoAxesColumn />,
    description: "A reliable platform that helps our team move faster and scale with confidence.",
    clientName: "Alex Morgan",
    clientJob: "CEO, Northstar",
  },
  { z:20,
    title: "A thoughtful partnership",
    icon: <Handshake />,
    description: "The team understood our goals and delivered a solution that fits the way we work.",
    clientName: "Jamie Lee",
    clientJob: "Product Lead, Gather",
  },
  { z:30,
    title: "Made to work seamlessly",
    icon: <Zap />,
    description: "Our workflows are simpler, and our customers get a smoother experience every day.",
    clientName: "Taylor Kim",
    clientJob: "COO, Flowdesk",
  },
  { z:40,
    title: "Quality we can count on",
    icon: <Sparkle />,
    description: "From the first conversation to launch, every detail was handled with care.",
    clientName: "Jordan Patel",
    clientJob: "Founder, Brightside",
  },
  { z:50, 
    title: "Ready for what’s next",
    icon: <Rocket />,
    description: "We now have the tools and confidence to take our business to the next level.",
    clientName: "Casey Rivera",
    clientJob: "Managing Director, Orbit",
  },
];



const LoopCards = () => {

  const [timer,setTimer]=useState(0)
    const [currentCard,setCurrentCard]=useState(0)
    const sectionRef = useRef<HTMLElement>(null);
    const startAnimation = useInView(sectionRef, {
      once: true,
      amount: 0.25,
    });
    const reduceMotion = useReducedMotion()
    const time = 5000

    useEffect(() => {
        if (!startAnimation) return;
     const interval = setInterval(()=>{
      setCurrentCard((prev) => (prev + 1) % products.length)
    },time)
    
    return () => {
      clearInterval(interval)
    }
   
    }, [startAnimation,time])
    
  useEffect(() => {
    if (timer >= 50) return;

    const timeout = setTimeout(() => {
      setTimer((count) => count + 1);
    }, 85);

    return () => clearTimeout(timeout);
  }, [timer]);

  const style = `animate-[progress-fill_5s_linear_forwards] bg-primary-dark origin-left`
const turn = useMotionValue(0);

  useEffect(() => {
    if (reduceMotion) return;

    const animation = animate(turn, 1, {
      ease: "linear",
      duration: 3,
      repeat: Infinity,
    });
    return () => animation.stop();
  }, [reduceMotion, turn]);

  console.log(startAnimation)
const gradient = useMotionTemplate`conic-gradient(from ${turn}turn, transparent 0%, var(--color-primary-light) 8%, var(--color-primary) 18%, var(--color-primary-dark) 32%, var(--color-primary-content) 42%, var(--color-primary-dark) 50%, transparent 58%)`
    return ( 
        <motion.section 
       ref={sectionRef}
        className="site-container py-20 lg:pt-20 lg:!mx-0 lg:!w-full lg:!max-w-none lg:!px-0">
            <section className="w-full h-full md:h-screen lg:h-[400px] flex flex-col gap-10 lg:gap-0 lg:flex-row items-start lg:items-center justify-center gap-8 md:gap-0 md:justify-between overflow-hidden ">
        <div className="flex flex-col items-start gap-4 w-full">
            <motion.h1 
            initial={{opacity:0}}
            whileInView={{opacity:1}}
            transition={{duration:0.3,ease:'linear'}}
            viewport={{once:true,amount:0.25}}
            className="text-text text-4xl sm:text-7xl lg:text-8xl font-medium tracking-tighter text-balance">What our customers think</motion.h1>
            <motion.p 
            initial={{opacity:0}}
            whileInView={{opacity:1}}
            transition={{duration:0.3,delay:0.15,ease:'linear'}}
            viewport={{once:true,amount:0.25}}
            className="text-text-lighter text-sm font-light  text-balance max-w-2xl">Software outsourcing from Prishtinë for teams in the US, UK and Europe. Four things we do properly, and one we are quietly good at.</motion.p>
           <motion.div 
           initial={{opacity:0}}
           whileInView={{opacity:1}}
           transition={{duration:0.3,delay:0.25,ease:'linear'}}
           viewport={{once:true,amount:0.25}}
           className="flex items-center gap-2 mt-4">
             {[1,2,3,4,5].map((item,index)=>(
                <div key={item} className="bg-border w-12 sm:w-22 h-2 rounded-lg cursor-pointer">
                    <div onClick={()=>{
                        setCurrentCard(index)
                        setTimer(0)
                    }} className={`${currentCard === index ? style :currentCard > index ?'bg-primary-dark':''} cursor-pointer rounded-lg  h-2`}></div>
                </div>
            ))}
           </motion.div>
        </div>
<motion.div
initial={{opacity:0}}
 whileInView={{opacity:1}}
transition={{duration:0.3,delay:0.25,ease:'linear'}}
viewport={{once:true,amount:0.25}}
 className="mt-0 flex gap-6 overflow-hidden relative w-full max-w-[500px] h-[300px] md:h-full">            
  <AnimatePresence mode="wait" initial={false}>
        {products[currentCard] && (
            <motion.article
            key={products[currentCard].clientName}
            initial={{
                opacity: 0,
                scale: reduceMotion ? 1 : 0.96,
                filter: "blur(4px)",
            }}
            animate={{
                opacity: 1,
                scale: 1,
                filter: "blur(0px)",
            }}
            exit={{
                opacity: 0,
                scale: reduceMotion ? 1 : 0.98,
                filter: "blur(4px)",
            }}
            transition={{
                duration: reduceMotion ? 0 : 0.45,
               
            }}
            style={{ backgroundImage: gradient }}
            className="group absolute inset-0 top-0 right-0 w-full min-w-0 overflow-hidden rounded-3xl border border-transparent p-px shadow-xl transition-shadow duration-300 hover:shadow-2xl"
            >
                
            <div className="relative isolate flex h-full w-full flex-col justify-between overflow-hidden rounded-[23px] bg-background p-6 sm:p-8">
            {/* Dynamic Ambient Background Glows */}
            <div className="pointer-events-none absolute -top-12 -left-12 h-32 w-32 rounded-full bg-primary/20 blur-3xl transition-all duration-500 group-hover:scale-125 group-hover:bg-primary/30" />
            <div  className="pointer-events-none absolute -bottom-12 -right-12 h-32 w-32 rounded-full bg-primary-dark/30 blur-3xl transition-all duration-500 group-hover:scale-125 group-hover:bg-primary-dark/30" />

            {/* Decorative Quote Mark Watermark */}
            <div className="pointer-events-none absolute right-6 top-4 select-none font-serif text-8xl font-black text-text/5">
                “
            </div>

            {/* Card Header & Main Content */}
            <div className="relative z-10 flex flex-col items-start w-full">
                {/* Icon Container with subtle glow and border */}
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-text text-background shadow-md shadow-text/10 ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-105">
                {products[currentCard].icon}
                </div>

                {/* Title */}
                <h2 className="mt-5 text-xl font-semibold tracking-tight text-text sm:text-2xl">
                {products[currentCard].title}
                </h2>

                {/* Description Body */}
                <p className="mt-3 text-start text-sm leading-relaxed text-text-lighter sm:text-base">
                "{products[currentCard].description}"
                </p>
            </div>

            {/* Footer / Author Metadata */}
            <div className="relative z-10 mt-8 border-t border-border/40 pt-4 w-full">
                <div className="flex items-center gap-3">
                {/* Accent dot / Avatar placeholder indicator */}
                <div className="h-2.5 w-2.5 rounded-full bg-primary animate-pulse" />
                
                <div className="flex flex-col items-start text-left">
                    <p className="text-sm font-semibold text-text leading-tight">
                    {products[currentCard].clientName}
                    </p>
                    <p className="text-xs text-text-lighter/80 mt-0.5">
                    {products[currentCard].clientJob}
                    </p>
                </div>
                </div>
            </div>
              </div>
            </motion.article>
        )}
        </AnimatePresence>
          </motion.div>
        </section>
        </motion.section>
     );
}
 
export default LoopCards;