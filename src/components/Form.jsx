export default function Form() {

   return (
      <form className="flex flex-col justify-center max-w-lg mx-auto px-4 space-y-6">
         <div>
            <label htmlFor="Enter your full name" className="mb-2 text-slate-900  font-medium text-sm inline-block">Full name
               small</label>
            <input type="text" id="Enter your full name" placeholder="John Smith"
               className="px-2.5 py-2 text-sm text-slate-900 rounded-md  dark:bg-neutral-800 w-full outline-1 -outline-offset-1 outline-slate-300 dark:outline-neutral-700 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600" />
         </div>

         <div>
            <label htmlFor="Email
            " className="mb-2 text-slate-900  font-medium text-sm inline-block">Email
            </label>
            <input type="email" id="Email" placeholder="john@example.com"
               className="px-3 py-2.5 text-sm text-slate-900  rounded-md dark:bg-neutral-800 w-full outline-1 -outline-offset-1 outline-slate-300 dark:outline-neutral-700 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600" />
         </div>
            <button className="btn bg-amber-100font-bold text-amber-900 hover:bg-green-500">Submit</button>

        
      </form>
   );
}