"use client";

import { Button } from "@/components/ui/button";
import { SignInButton, useUser } from "@clerk/nextjs";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const MenuOptions = [
  {
    name: "Pricing",
    path: "/pricing",
  },
  {
    name: "Contact Us",
    path: "/contact-us",
  },
];

const Header = () => {
  const { isSignedIn } = useUser(); // Clerk hook to check login status

  return (
    <div className="flex items-center justify-between p-4 shadow">
      {/* Logo */}
      <div className="flex gap-2 items-center">
        <Image src={"/logo.svg"} alt="logo" width={35} height={35} />
        <h2 className="font-bold text-xl">AI Website Generator</h2>
      </div>

      {/* Menu Options */}
      <div className="flex gap-3">
        {MenuOptions.map((menu, index) => (
          <Link href={menu.path} key={index}>
            <Button variant="ghost">{menu.name}</Button>
          </Link>
        ))}
      </div>

      {/* Auth Button */}
      <div className="flex gap-3 items-center">
        {isSignedIn ? (
          // ✅ If user is logged in → Direct link to workspaces
          <Link href="/workspaces">
            <Button>
              Get Started <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        ) : (
          // 🔒 If user not logged in → Show Clerk sign-in modal
          <SignInButton mode="modal" forceRedirectUrl="/workspaces">
            <Button>
              Get Started <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </SignInButton>
        )}
      </div>
    </div>
  );
};

export default Header;
