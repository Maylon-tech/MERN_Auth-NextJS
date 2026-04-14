import FormLayout from "@/components/layouts/FormLayout"


const Register = () => {
  return (
    <FormLayout
        title="Create an Account"
        subTitle="Sign up to get Started"
    >
      <form className="space-y-5">
        <div>
            <label className="block text-sm text-gray-300 mb-1">Name</label>
            <input 
                type="text" 
                placeholder="John Doe"
                className={`w-full rounded-lg bg-gray-800 border px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 border-gray-700 focus:ring-teal-500`}
            />
        </div>
        
        <div>
            <label className="block text-sm text-gray-300 mb-1">Email</label>
            <input 
                type="email" 
                placeholder="john@3example.com"
                className={`w-full rounded-lg bg-gray-800 border px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 border-gray-700 focus:ring-teal-500`}
            />
        </div>
        
        <div>
            <label className="block text-sm text-gray-300 mb-1">Password</label>
            <input 
                type="password" 
                placeholder="*********"
                className={`w-full rounded-lg bg-gray-800 border px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 border-gray-700 focus:ring-teal-500`}
            />
        </div>
        
        <div>
            <label className="block text-sm text-gray-300 mb-1">Confirm Password</label>
            <input 
                type="password" 
                placeholder="*********"
                className={`w-full rounded-lg bg-gray-800 border px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 border-gray-700 focus:ring-teal-500`}
            />
        </div>
        
        <button 
            type="submit"
            className="w-full bg-teal-500 hover:bg-teal-600 transition text-white fot-medium py-2.5 rounded-lg flex items-center justify-center disabled:opacity-70 cursor-pointer"
        >
            Register
        </button>
      </form>
      
      {/* divider */}
      <div className="my-6 flex items-center gap-2">
        <div className="flex-1 h-px bg-gray-800" />
        <span className="text-xs text-gray-500">OR CONTINUE WITH</span>
        <div className="flex-1 h-px bg-gray-800" />
      </div>
      {/* SOCIAL AUTH */}
      <div className="grid grid-cols-2 gap-3">
        <button type="button" className="flex items-center justify-center gap-2 border border-gray-700 hover:bg-gray-800 hover:border-gray-600 transition text-white py-2.5 rounded-lg text-sm">
            
        </button>
      </div>
    </FormLayout>
  )
}

export default Register
