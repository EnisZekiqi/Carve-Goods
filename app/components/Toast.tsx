'use client'
import {useToast} from '../hooks/useToast'

const Toast = () => {

    const copy = {
  create: { title: "Created", bg: "bg-green-500" },
  edit: { title: "Updated", bg: "bg-blue-500" },
  delete: { title: "Deleted", bg: "bg-red-500" },
   error: { title: "Error", bg: "bg-red-800" }
};

const { open, kind, message, hideToast } = useToast();
if (!open || !kind) return null;

const toastCopy = copy[kind]

setTimeout(() => {
    if (open || kind) {
        hideToast()
    }
}, 2000);


    return ( 
        <section className={`fixed bottom-4 right-4 ${toastCopy.bg} text-white p-4 rounded shadow-lg`}>
         <h3>{toastCopy.title}</h3>
        <p>{message}</p>
        <button onClick={hideToast}>Close</button>
        </section>
     );
}
 
export default Toast;