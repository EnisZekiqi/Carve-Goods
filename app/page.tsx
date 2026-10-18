'use client'
import React, { useRef, useLayoutEffect, useState,useEffect } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useVelocity,
  useAnimationFrame,
  AnimatePresence
} from 'motion/react';
import Link from 'next/link';
import Dissapear from './components/Dissapear';
import Products from './components/Products';
import Sponsors from './components/Sponsors';
import ChooseUs from './components/ChooseUs';
import LoopCards from './components/LoopCards';
interface VelocityMapping {
  input: [number, number];
  output: [number, number];
}

interface VelocityTextProps {
  children: React.ReactNode;
  baseVelocity: number;
  scrollContainerRef?: React.RefObject<HTMLElement>;
  className?: string;
  damping?: number;
  stiffness?: number;
  numCopies?: number;
  velocityMapping?: VelocityMapping;
  parallaxClassName?: string;
  scrollerClassName?: string;
  parallaxStyle?: React.CSSProperties;
  scrollerStyle?: React.CSSProperties;
}

interface ScrollVelocityProps {
  scrollContainerRef?: React.RefObject<HTMLElement>;
  texts?: React.ReactNode[];
  velocity?: number;
  className?: string;
  damping?: number;
  stiffness?: number;
  numCopies?: number;
  velocityMapping?: VelocityMapping;
  parallaxClassName?: string;
  scrollerClassName?: string;
  parallaxStyle?: React.CSSProperties;
  scrollerStyle?: React.CSSProperties;
}

const products = [
  {
    id:0,
    title: 'Wireless Headphones',
    description: 'Immersive sound with all-day comfort and crystal-clear audio.',
    image:
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id:1,
    title: 'Smart Watch',
    description: 'Track your fitness, stay connected, and move through the day in style.',
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
  },
  {
    id:2,
    title: 'Modern Camera',
    description: 'Capture stunning photos with premium lenses and sleek design.',
    image:
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80',
  },
  {
    id:3,
    title: 'Designer Bag',
    description: 'A refined everyday accessory built for comfort and a polished look.',
    image:
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80',
  },
  {
    id:4,
    title: 'Premium Sneaker',
    description: 'Lightweight performance and a clean silhouette for everyday wear.',
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
  },
];

const faqs = [
  {
    id: 1,
    question: 'What payment methods do you accept?',
    answer: 'We accept Visa, Mastercard, PayPal, Apple Pay, and other secure online payment methods.',
  },
  {
    id: 2,
    question: 'How long does shipping take?',
    answer: 'Standard shipping usually takes 3-5 business days, while express shipping can arrive within 1-2 business days.',
  },
  {
    id: 3,
    question: 'Can I return an item?',
    answer: 'Yes, you can return items within 30 days of delivery if they are unused and in their original packaging.',
  },
  {
    id: 4,
    question: 'Do you offer international shipping?',
    answer: 'Yes, we ship internationally to selected countries. Shipping costs and delivery times vary by location.',
  },
  {
    id: 5,
    question: 'How do I contact customer support?',
    answer: 'You can contact our support team via email, live chat, or the contact form on our website.',
  },
];

export default function Page() {
  const sectionRef = useRef<HTMLElement>(null);
  const arrivalsRef = useRef<HTMLElement>(null);

  const [faq, setFaq] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const { scrollYProgress: arrivalsProgress } = useScroll({
    target: arrivalsRef,
    offset: ['start end', 'end start'],
  });

  
  const heroCopyY = useTransform(scrollYProgress, [0, 0.7], [0, -100]);
const heroCopyOpacity = useTransform(
  scrollYProgress,
  [0, 0.25, 0.75, 1],
  [1, 1, 0, 0]
);

const heroImageY = useTransform(scrollYProgress, [0, 1], [80, -120]);
const heroImageScale = useTransform(scrollYProgress, [0, 1], [0.85, 1.15]);
const heroImageOpacity = useTransform(
  scrollYProgress,
  [0, 0.15, 0.8, 1],
  [0, 1, 1, 0]
);
const heroImageY2 = useTransform(scrollYProgress, [0, 0.7], [50, -100]);
const heroImageScale2 = useTransform(scrollYProgress, [0, 0.7], [0.85, 1]);
const heroImageRotate2 = useTransform(scrollYProgress, [0, 0.7], [-8, 5]);

const heroImageOpacity2 = useTransform(
  scrollYProgress,
  [0, 0.15, 0.6, 0.8],
  [0, 1, 1, 0]
);
  const [currentCard,setCurrentCard]=useState(0)
const time = 5000
  useEffect(() => {
    const interval = setInterval(()=>{
      setCurrentCard((prev) => (prev + 1) % products.length)
    },time)
  
    return () => {
      clearInterval(interval)
    }
  }, [products.length])


  const panelY = useTransform(arrivalsProgress, [0, 1], [80, -220]);
  const example = 'New Arrivals'
  const containerVariant = {
    hidden: { opacity: 1 },
  visible: (i = 1) => ({
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.5 * i,damping:200 },
  }),
  };

  const childrenVariant = {
    hidden: { opacity: 0, y: -60 },
  visible: { opacity: 1, y:0 },
  };
  const goodsLayer = {
  hidden: {
    opacity: 0,
    scale: 1.04,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.42,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

  return (
    <main className=" bg-foreground text-text ">
      <section
  ref={sectionRef}
  className="relative h-[200vh] max-w-[1600px]"
>
  <div className="sticky mask-linear-50 top-0 isolate flex h-screen overflow-hidden rounded-b-[3rem] bg-foreground">
    <div className="absolute inset-0 " />
    <div className="absolute bg-foreground opacity-100 blur-2xl z-20 w-48 h-48 -top-14 -left-12"></div>
    <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl" />

    <div className="site-container px-8 relative z-10 grid items-center gap-10 py-20 md:grid-cols-2">
      <motion.div
        style={{
          y: heroCopyY,
          opacity: heroCopyOpacity,
        }}
        className="max-w-xl relative"
      >
       
        <p className="relative text-sm font-light uppercase tracking-[0.28em] text-text-light">
          Simple products / better routines
        </p>  
        
        <div className="relative mt-7 leading-[0.78] tracking-tighter">
          <motion.h1
          initial={{opacity:0}}
          animate={{opacity:1}}
          transition={{duration:0.3}}
            className="relative z-10 whitespace-nowrap text-[4.5rem] font-black uppercase text-transparent sm:text-[8rem] lg:text-[9.5rem]"
            style={{ WebkitTextStroke: '2px var(--color-text)' }}
          >
            Carve
          </motion.h1>

          <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
          className="relative mt-2 inline-block whitespace-nowrap text-[4.5rem] font-black uppercase sm:text-[8rem] lg:text-[9.5rem]"
        >
          <motion.span
            variants={goodsLayer}
            aria-hidden="true"
            className="absolute left-0 top-0 translate-x-[0.14em] translate-y-[0.14em] text-primary-dark/35"
          >
            Goods
          </motion.span>

          <motion.span
            variants={goodsLayer}
            aria-hidden="true"
            className="absolute left-0 top-0 translate-x-[0.08em] translate-y-[0.08em] text-primary-dark/70"
          >
            Goods
          </motion.span>

          <motion.span
            variants={goodsLayer}
            className="relative z-10 text-text"
          >
            Goods
          </motion.span>
        </motion.div>
          
        </div>
          
        <motion.p
        initial={{opacity:0}}
        animate={{opacity:1}}
        transition={{duration:0.3,delay:0.15}}
        className="mt-8 max-w-md text-lg leading-8 text-text-light">
          Thoughtful objects for the way you live, made to feel good in the
          everyday.
        </motion.p>

        

       <motion.div
       initial={{opacity:0}}
        animate={{opacity:1}}
        transition={{duration:0.3,delay:0.2}}
       className="flex items-center gap-4 mt-8">
         <Link
          href="/products"
          className=" inline-flex rounded-lg bg-text px-6 py-3 font-medium text-background transition hover:bg-text-light"
        >
          Browse products
        </Link>
        <p className='text-text-lighter text-xs font-light'>Discover useful products</p>
       </motion.div>
      </motion.div>

      <motion.div
        style={{
          y: heroImageY,
          scale: heroImageScale,
          opacity: heroImageOpacity,
        }}
        className="relative flex items-center justify-center"
      >
        <div className="absolute h-[280px] w-[280px] rounded-full bg-primary/30 blur-2xl sm:h-[420px] sm:w-[420px]" />

        <img
          src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80"
          alt="Featured product"
          className="relative z-10 h-auto w-full max-w-md rounded-3xl object-cover shadow-2xl"
        />
      </motion.div>
      <motion.div
          style={{
            y: heroImageY2,
            scale: heroImageScale2,
            rotate: heroImageRotate2,
            opacity: heroImageOpacity2,
          }}
          className="absolute right-[-0.5rem] top-[12%] z-20 w-32 rounded-2xl border-8 border-foreground bg-foreground shadow-2xl sm:right-[-1rem] sm:w-44 md:right-[2.5rem] md:w-52"
        >
          <img
            src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80"
            alt="Featured camera"
            className="aspect-[4/5] h-auto w-full rounded-lg object-cover"
          />
        </motion.div>
    </div>

    <motion.div
      style={{ opacity: heroImageOpacity }}
      className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 text-center text-sm uppercase tracking-[0.25em] text-text-light"
    >
      Scroll to explore
    </motion.div>
  </div>
</section>
      <Dissapear/>
          <LoopCards/>
        
         <section ref={arrivalsRef} className="relative h-[200vh] bg-foreground">
      
      {/* 2. Sticky white background container stays pinned for the entire 200vh */}
       <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden bg-foreground">
         <Products />
      </div>

      {/* 3. Black card scrolls UP and covers the sticky white section */}
      <motion.div
        style={{ y: panelY }}
        className="relative z-10 mt-10 flex min-h-screen w-full flex-col items-center overflow-hidden rounded-t-[40px] bg-foreground p-8 border-t border-l border-r   border-border/50 text-text md:p-12"
      >
        <motion.div
        initial={{scale:1,opacity:1}}
        whileInView={{scale:[1,0.7,1],opacity:[1,0.7,1]}}
        transition={{duration:4,ease:'easeInOut',repeat:Infinity}}
        className="absolute  duration-500 blur-2xl w-44 h-44 bg-primary-dark/40 opacity-50 right-0 top-4"></motion.div>
        <motion.div
        initial={{scale:1,opacity:1}}
        whileInView={{scale:[1,0.7,1],opacity:[1,0.7,1]}}
        transition={{duration:4,ease:'easeInOut',repeat:Infinity}}
        className="absolute  blur-2xl w-44 h-44 bg-background opacity-50 left-0 bottom-14"></motion.div>
        <motion.div
          className="site-container-narrow flex w-full flex-col items-center"
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
         
         <div className="flex items-center justify-center gap-4">
                  <span className="text-sm uppercase text-background font-light p-2 rounded-full bg-text">
                 <svg width="24" height="auto" viewBox="0 0 50 39" fill="none" xmlns="http://www.w3.org/2000/svg" className=" fill-foreground"><path d="M16.4992 2H37.5808L22.0816 24.9729H1L16.4992 2Z" stop-color="#000000"></path><path d="M17.4224 27.102L11.4192 36H33.5008L49 13.0271H32.7024L23.2064 27.102H17.4224Z" stop-color="#000000"></path></svg>
                </span>
                <p className="text-sm uppercase text-text font-light">Lorem ipsum, dolor sit amet </p>
                </div>
          <motion.h3 variants={childrenVariant} className="mt-3 text-text text-8xl tracking-tighter font-medium text-center ">
            The <b className='text-primary-dark/70 font-medium'>practical</b> answers.
          </motion.h3>
          <motion.p variants={childrenVariant} className="mt-4 text-sm text-text-light text-center md:text-md">
            Premium products designed to simplify your routine and elevate the way you move through the day.
          </motion.p>
        </motion.div>
         <div className="mt-8 flex w-full max-w-4xl flex-col gap-4">
           {faqs.map((item)=>(
             <div key={item.id} onClick={()=>setFaq(faq === item.id ? null : item.id)} 
             className={`text-text ${faq === item.id ? 'h-30 border-primary-dark/70':' h-15 border-border'} w-full transition-all duration-300 flex cursor-pointer flex-col items-start rounded-lg border bg-foreground p-4 text-xl`}>
               <h1 className="text-text font-medium">{item.question}</h1>
             <AnimatePresence>
               {faq === item.id && 
               <motion.p 
               initial={{opacity:0}}
               animate={{opacity:faq === item.id ? 1 :0}}
               transition={{duration:0.4}}
               className="mt-4 text-lg font-light text-text-light">{item.answer}</motion.p>
               }
             </AnimatePresence>
               </div>
           ))}
         </div>
      </motion.div>
        
    </section>
    <ChooseUs/>
    </main>
  );
}

function useElementWidth<T extends HTMLElement>(ref: React.RefObject<T | null>): number {
  const [width, setWidth] = useState(0);

  useLayoutEffect(() => {
    function updateWidth() {
      if (ref.current) {
        setWidth(ref.current.offsetWidth);
      }
    }
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, [ref]);

  return width;
}

export const ScrollVelocity: React.FC<ScrollVelocityProps> = ({
  scrollContainerRef,
  texts = ['Move with intention', 'Everyday essentials', 'Designed for your routine'],
  velocity = 100,
  className = '',
  damping = 50,
  stiffness = 400,
  numCopies = 6,
  velocityMapping = { input: [0, 1000], output: [0, 5] },
  parallaxClassName = 'parallax',
  scrollerClassName = 'scroller',
  parallaxStyle,
  scrollerStyle
}) => {
  function VelocityText({
    children,
    baseVelocity = velocity,
    scrollContainerRef,
    className = '',
    damping,
    stiffness,
    numCopies,
    velocityMapping,
    parallaxClassName,
    scrollerClassName,
    parallaxStyle,
    scrollerStyle
  }: VelocityTextProps) {
    const baseX = useMotionValue(0);
    const scrollOptions = scrollContainerRef ? { container: scrollContainerRef } : {};
    const { scrollY } = useScroll(scrollOptions);
    const scrollVelocity = useVelocity(scrollY);
    const smoothVelocity = useSpring(scrollVelocity, {
      damping: damping ?? 50,
      stiffness: stiffness ?? 400
    });
    const velocityFactor = useTransform(
      smoothVelocity,
      velocityMapping?.input || [0, 1000],
      velocityMapping?.output || [0, 5],
      { clamp: false }
    );

    const copyRef = useRef<HTMLSpanElement>(null);
    const copyWidth = useElementWidth(copyRef);

    function wrap(min: number, max: number, v: number): number {
      const range = max - min;
      const mod = (((v - min) % range) + range) % range;
      return mod + min;
    }

    const x = useTransform(baseX, v => {
      if (copyWidth === 0) return '0px';
      return `${wrap(-copyWidth, 0, v)}px`;
    });

    const directionFactor = useRef<number>(1);
    useAnimationFrame((t, delta) => {
      let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

      if (velocityFactor.get() < 0) {
        directionFactor.current = -1;
      } else if (velocityFactor.get() > 0) {
        directionFactor.current = 1;
      }

      moveBy += directionFactor.current * moveBy * velocityFactor.get();
      baseX.set(baseX.get() + moveBy);
    });

    const spans = [];
    for (let i = 0; i < (numCopies ?? 6); i++) {
      spans.push(
        <span className={`flex-shrink-0 ${className}`} key={i} ref={i === 0 ? copyRef : null}>
          {children}&nbsp;
        </span>
      );
    }

    return (
      <div className={`${parallaxClassName} relative overflow-hidden`} style={parallaxStyle}>
        <motion.div
          className={`${scrollerClassName} flex whitespace-nowrap text-center font-sans text-4xl font-bold tracking-[-0.02em] drop-shadow md:text-[5rem] md:leading-[5rem]`}
          style={{ x, ...scrollerStyle }}
        >
          {spans}
        </motion.div>
      </div>
    );
  }

  return (
    <section>
      {texts.map((text, index) => (
        <VelocityText
          key={index}
          className={className}
          baseVelocity={index % 2 !== 0 ? -velocity : velocity}
          scrollContainerRef={scrollContainerRef}
          damping={damping}
          stiffness={stiffness}
          numCopies={numCopies}
          velocityMapping={velocityMapping}
          parallaxClassName={parallaxClassName}
          scrollerClassName={scrollerClassName}
          parallaxStyle={parallaxStyle}
          scrollerStyle={scrollerStyle}
        >
          {text}
        </VelocityText>
      ))}
    </section>
  );
};


    function Featured({product, currentCard}) {
      return (<section className="mx-auto max-w-9xl px-6 pb-20 pt-24">
        <div className="mb-8 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-blue-400">Featured</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Popular Picks</h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5 ">
          {products.map(product => <motion.article key={product.title} whileHover={{
      y: -6
    }} className={`group ${currentCard === product.id ? 'grayscale-0 opacity-100' : 'opacity-50 grayscale-70'} overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 shadow-lg shadow-black/20`}>
              <div className="relative h-52 overflow-hidden">
                <img src={product.image} alt={product.title} className={`h-full w-full object-cover transition duration-500  ${currentCard === product.id ? 'scale-105' : 'scale-100'}`} />
              </div>

              <div className="p-4">
                <h3 className="text-xl font-semibold text-white">{product.title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-300">{product.description}</p>
              </div>
            </motion.article>)}
        </div>
          
      </section>);
    }
  
