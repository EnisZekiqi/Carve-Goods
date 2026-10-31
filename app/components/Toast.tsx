'use client'
import { X,CircleAlert, CheckCircle } from 'lucide-react';
import {useToast} from '../hooks/useToast'
import { AnimatePresence,motion } from 'motion/react';


const Toast = () => {

    const copy = {
  create: { title: "Created", bg: "bg-background border border-green-500",button:'bg-green-500',icon:<CheckCircle /> },
  edit: { title: "Updated", bg: "bg-blue-500",button:'',icon:'' },
  delete: { title: "Deleted", bg: "bg-red-500",button:'',icon:'' },
   error: { title: "Error", bg: "bg-background border border-red-500",button:'bg-red-500',icon:<CircleAlert color='oklch(63.7% 0.237 25.331)' /> }
};

const { open, kind, message, hideToast } = useToast();
if (!open || !kind) return null;

const toastCopy = copy[kind]

setTimeout(() => {
    if (open || kind) {
        hideToast()
    }
}, 3200);


    return ( 
        <AnimatePresence mode='wait'>
            <motion.section
            initial={{opacity:0,y:-10}}
            animate={{opacity:1,y:0}}
            exit={{opacity:0,y:-10}}
            transition={{duration:0.3,ease:'linear'}}
            className={`fixed bottom-4 space-y-2 right-4 ${toastCopy.bg} rounded-xl text-text px-4 py-2 z-[1000] rounded-xl shadow-lg`}>
         <div className="flex items-center justify-between w-full">
            <h3 className='text-xl font-medium tracking-tighter'>{toastCopy.title}</h3>
          <button onClick={hideToast} className={`${toastCopy.button} rounded-lg text-foreground cursor-pointer`}><X/></button>
          </div>   
        <p className='text-base font-light tracking-tighter'>{message}</p>
       
        </motion.section>
        </AnimatePresence>
     );
}
 
export default Toast;