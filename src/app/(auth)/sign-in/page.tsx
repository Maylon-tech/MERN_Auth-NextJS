import FormLayout from "@/components/layouts/FormLayout"



const SignIn = () => {
  return (
     <FormLayout
        title="Sign In to Account"
        subTitle="Welcome back"
    >
      <form className="space-y-5">                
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
      </form>
    </FormLayout>
  )
}

export default SignIn
