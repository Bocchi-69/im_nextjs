"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function Register() {
  const router = useRouter();

  const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const years = Array.from({ length: 100 }, (_, i) => new Date().getFullYear() - i);

  return (
    <div className="min-h-screen flex flex-col items-center py-10 px-4">
      <div className="w-full max-w-[520px]">

        <button onClick={() => router.back()} className="text-gray-600 mb-4 hover:text-black hover:cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        {/* Meta Logo */}
        <div className="flex items-center gap-1.5 mb-4">
          <Image src="/images/meta_logo.png" alt="Meta" width={18} height={18} />
          <span className="text-gray-800 text-sm font-semibold">Meta</span>
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-bold text-black mb-1">Get started on Facebook</h1>
        <p className="text-gray-500 text-sm mb-6">
          Create an account to connect with friends, family and communities of people who share your interests.
        </p>

        {/* Name */}
        <p className="font-semibold text-gray-900 mb-2">Name</p>
        <div className="flex gap-3 mb-5">
          <input
            type="text"
            placeholder="First name"
            className="w-1/2 px-4 py-3 border border-gray-300 rounded-xl text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:border-blue-400 focus:shadow-[0_0_0_3px_rgba(100,149,237,0.3)]"
          />
          <input
            type="text"
            placeholder="Last name"
            className="w-1/2 px-4 py-3 border border-gray-300 rounded-xl text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:border-blue-400 focus:shadow-[0_0_0_3px_rgba(100,149,237,0.3)]"
          />
        </div>

        {/* Birthday */}
        <p className="font-semibold text-gray-900 mb-1">
          Birthday <span className="font-normal text-gray-400 text-sm">⓪</span>
        </p>
        <div className="flex gap-3 mb-5">
          <select className="w-1/3 px-4 py-3 border border-gray-300 rounded-xl text-sm text-gray-500 focus:outline-none focus:border-blue-400 appearance-none bg-white cursor-pointer">
            <option value="">Month</option>
            {months.map((m) => <option key={m}>{m}</option>)}
          </select>
          <select className="w-1/3 px-4 py-3 border border-gray-300 rounded-xl text-sm text-gray-500 focus:outline-none focus:border-blue-400 appearance-none bg-white cursor-pointer">
            <option value="">Day</option>
            {days.map((d) => <option key={d}>{d}</option>)}
          </select>
          <select className="w-1/3 px-4 py-3 border border-gray-300 rounded-xl text-sm text-gray-500 focus:outline-none focus:border-blue-400 appearance-none bg-white cursor-pointer">
            <option value="">Year</option>
            {years.map((y) => <option key={y}>{y}</option>)}
          </select>
        </div>

        {/* Gender */}
        <p className="font-semibold text-gray-900 mb-1">Gender</p>
        <div className="mb-5">
          <select className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm text-gray-500 focus:outline-none focus:border-blue-400 appearance-none bg-white cursor-pointer">
            <option value="">Select your gender</option>
            <option>Female</option>
            <option>Male</option>
            <option>Custom</option>
          </select>
        </div>

        {/* Mobile / Email */}
        <p className="font-semibold text-gray-900 mb-2">Mobile number or email</p>
        <input
          type="text"
          placeholder="Mobile number or email"
          className="w-full px-4 py-3 border border-gray-300 rounded-xl text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:border-blue-400 focus:shadow-[0_0_0_3px_rgba(100,149,237,0.3)] mb-2"
        />
        <p className="text-xs text-gray-500 mb-5">
          You may receive notifications from us.{" "}
          <span className="text-blue-600 cursor-pointer hover:underline">Learn why we ask for your contact information</span>
        </p>

        {/* Password */}
        <p className="font-semibold text-gray-900 mb-2">Password</p>
        <input
          type="password"
          placeholder="Password"
          className="w-full px-4 py-3 border border-gray-300 rounded-xl text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:border-blue-400 focus:shadow-[0_0_0_3px_rgba(100,149,237,0.3)] mb-5"
        />

        {/* Disclaimer */}
        <p className="text-xs text-gray-500 mb-2">
          People who use our service may have uploaded your contact information to Facebook.{" "}
          <span className="text-blue-600 cursor-pointer hover:underline">Learn more.</span>
        </p>
        <p className="text-xs text-gray-500 mb-2">
          By tapping Submit, you agree to create an account and to Facebook's{" "}
          <span className="text-blue-600 cursor-pointer hover:underline">Terms</span>,{" "}
          <span className="text-blue-600 cursor-pointer hover:underline">Privacy Policy</span> and{" "}
          <span className="text-blue-600 cursor-pointer hover:underline">Cookies Policy</span>.
        </p>
        <p className="text-xs text-gray-500 mb-6">
          The <span className="text-blue-600 cursor-pointer hover:underline">Privacy Policy</span> describes the ways we can use the information we collect when you create an account. For example, we use this information to provide, personalize and improve our products, including ads.
        </p>

        {/* Buttons */}
        <button className="w-full py-3 bg-blue-600 hover:bg-blue-700 cursor-pointer text-white font-semibold rounded-full text-base transition-colors duration-150 mb-3">
          Submit
        </button>
        <button
          onClick={() => router.back()}
          className="w-full py-3 border border-gray-300 rounded-full text-base font-semibold text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors duration-150"
        >
          I already have an account
        </button>

      </div>
    </div>
  );
}