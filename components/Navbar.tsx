"use client";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Show, SignInButton,  UserButton, useUser } from "@clerk/nextjs";
import { Button } from "./ui/button";
import { useState } from "react";

 const navItems = [
   { label: "Library", href: "/" },
   { label: "Add New", href: "/add/new" },
 ];

export default function Navbar() {
   const pathName = usePathname();
   const [open ,setOpen]=useState(false)
const {user}=useUser()
  return (

<nav className="bg-[#E2DDD4] fixed w-full z-20 top-0 inset-s-0 shadow-lg shadow-[#edbc51]">
  <div className="max-w-7xl flex flex-wrap items-center justify-between mx-auto p-4">
      <Link href={`/`} className="flex gap-0.5 items-center">
         <Image
            src={`bookLogo.svg`}
            height={42}
            width={26}
            alt="ai website"
            className="filter contrast-150 saturate-50 brightness-110 grayscale-20"
           ></Image>
           <span className="logo-text">MSC Site</span>
         </Link>
    <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
      
      <Show when="signed-out" fallback={
        <div className="flex gap-3 items-center">
          <UserButton />
{user?.firstName&&(
  <Link  href={`/subscriptions`}>{user.firstName} </Link>
)}
        </div>
        
        }>
         <div className="flex items-center gap-2">
          <Button className="bg-main">
           <SignInButton mode="modal" />
          </Button>

           {/* <SignUpButton mode="modal" /> */}
         </div>
       </Show>

      <button onClick={()=>{setOpen(!open)}} data-collapse-toggle="navbar-sticky" type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-body rounded-base md:hidden hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2 focus:ring-neutral-tertiary" aria-controls="navbar-sticky" aria-expanded="false">
        <span className="sr-only">Open main menu</span>
        <svg className="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeWidth={2} d="M5 7h14M5 12h14M5 17h14" /></svg>
      </button>
    </div>
    <div className={`items-center justify-between ${!open&&'hidden'} w-full md:flex md:w-auto md:order-1`} id="navbar-sticky">
      <ul className="flex flex-col p-4 md:p-0 mt-4 font-medium border border-default rounded-base bg-neutral-secondary-soft md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-neutral-primary">
     {navItems.map((item) => {
       const isActive =
       pathName === item.href ||
       (item.href !== "/" && pathName.startsWith(item.href));
       return (
         <li  key={item.label}>

               <Link
                 className={cn(
                   "nav-link-base",
                   isActive ? "nav-link-active" : "text-black hover:opacity-70",
                  )}
                  
                  href={item.href}
                  >
                 {item.label}{" "}
               </Link>
                 </li>
             );
           })}
      </ul>
    </div>
  </div>
</nav>
            );
}
