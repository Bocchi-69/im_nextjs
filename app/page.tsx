import Image from "next/image"; 
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col lg:flex-row">
      <div className="lg:hidden mb-8 flex justify-center items-center gap-1.5">
        <Image
          src="/images/facebook_logo.png"
          alt="Logo"
          width={60}
          height={60}
        />
      </div>
      <div className="hidden lg:flex w-[60%] h-auto border-r-3 border-gray-300">
        <div className="flex flex-col w-[330px] h-[510px] justify-between py-[40px] mx-[40px] gap-[80%]">
          <div  className="mb-8">
            <Image
              src="/images/facebook_logo.png"
              alt="Logo"
              width={60}
              height={60}
            />
          </div>
          
          <div>
            <h1 className="text-6xl font-semibold text-black">
              Explore the things<br/>  
              <span className="text-blue-500">you love</span>
            </h1>
          </div>
        </div>
        <div className="h-screen w-screen">
          <img className="object-cover h-full w-[90%]" src="/images/facebook_hero_img.png" alt="hero_image" />
        </div>
      </div>
      
      
      <div className="flex flex-col justify-center items-center w-full lg:w-[50%] min-h-screen px-6 lg:px-12">
        <div className="w-full flex flex-col gap-4">
          <h2 className="text-bold text-lg text-black mb-2">
            Log into Facebook
          </h2>
          
          {/* Email input with floating label */}
          <div className="relative w-full">
            <input
              type="text"
              id="email"
              placeholder=" "
              className="peer w-full px-4 pt-5 pb-2 border border-gray-300 rounded-lg text-base text-gray-800 focus:outline-none focus:border-blue-400 focus:shadow-[0_0_0_3px_rgba(100,149,237,0.3)]"
            />
            <label
              htmlFor="email"
              className="absolute left-4 top-3.5 text-gray-500 text-base transition-all duration-150
                peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base
                peer-focus:top-1.5 peer-focus:text-xs
                peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-xs"
            >
              Email or mobile number
            </label>
          </div>
          
          {/* Password input with floating label */}
          <div className="relative w-full">
            <input
              type="password"
              id="password"
              placeholder=" "
              className="peer w-full px-4 pt-5 pb-2 border border-gray-300 rounded-lg text-base text-gray-800 focus:outline-none focus:border-blue-400 focus:shadow-[0_0_0_3px_rgba(100,149,237,0.3)]"
            />
            <label
              htmlFor="password"
              className="absolute left-4 top-3.5 text-gray-500 text-base transition-all duration-150
                peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base
                peer-focus:top-1.5 peer-focus:text-xs
                peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-xs"
            >
              Password
            </label>
          </div>

          <button className="w-full py-3 bg-blue-600 hover:bg-blue-700 cursor-pointer text-white text-base rounded-full transition-colors duration-150">
            Log in
          </button>

          <button className="w-full py-3 text-center rounded-full text-base text-black  hover:bg-gray-100 cursor-pointer focus:outline-none">
            Forgot password?
          </button>

          <Link href="/register">
            <button className="w-full py-2.5 border border-gray-300 rounded-full text-blue-600 font-semibold text-base hover:bg-gray-50 hover:cursor-pointer transition-colors duration-150">
              Create new account
            </button>
          </Link>

          <div className="flex justify-center items-center gap-1.5 mt-4">
            <Image
              src="/images/meta_logo.png"
              alt="Meta"
              width={18}
              height={18}
            />
            <span className="text-gray-600 text-sm">Meta</span>
          </div>
        </div>
      </div>
    </div>
  );
}
