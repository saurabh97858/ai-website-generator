"use client";

import { Button } from "@/components/ui/button";
import { SignInButton, useUser } from "@clerk/nextjs";
import {
  ArrowUp,
  HomeIcon,
  ImagePlus,
  Key,
  LayoutDashboard,
  Loader2Icon,
  User,
} from "lucide-react";
import React, { useState } from "react";
import axios from "axios";
import { v4 as uuidv4 } from "uuid";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

const suggestions = [
  {
    label: "Dashboard",
    prompt:
      "Create an analytics dashboard to track customers and revenue data for a saas",
    icon: LayoutDashboard,
  },
  {
    label: "SignUp Form",
    prompt:
      "Create a modern sign up form with email/password fields, Google and Github login options and terms checkbox",
    icon: Key,
  },
  {
    label: "Hero",
    prompt:
      "Create a modern header and centered hero section for a productivity SaaS. include a badge for features announcement, a title with a subtitle gradient effect.",
    icon: HomeIcon,
  },
  {
    label: "User profile card",
    prompt:
      "Create a modern user profile card component for a social media website",
    icon: User,
  },
];

const Hero = () => {
  const [userInput, setUserInput] = useState<string>("");
  const { user, isSignedIn } = useUser();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const CreateNewProject = async () => {
    try {
      setLoading(true);
      const projectId = uuidv4();
      const frameId = generateRandomFrameNumber();
      const messages = {
        role: "user",
        content: userInput,
      };

      await axios.post("/api/projects", {
        projectId,
        frameId,
        messages,
      });

      toast.success("Project Created Successfully");
      router.push(`/playground/${projectId}?frameId=${frameId}`);
    } catch (error) {
      console.error(error);
      toast.error("Internal Server Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center h-[80vh] justify-center">
      {/* Header */}
      <h2 className="font-bold text-6xl">What should we design?</h2>
      <p className="mt-2 text-xl text-gray-500">
        Generate, Edit and Explore design with AI , Export code as well
      </p>

      {/* Input box */}
      <div className="w-full max-w-xl p-5 border mt-5 rounded-2xl">
        <textarea
          placeholder="Describe your page design"
          value={userInput}
          onChange={(event) => setUserInput(event.target.value)}
          className="w-full h-24 focus:ring-0 resize-none outline-none"
        />

        <div className="flex justify-between items-center mt-2">
          <Button variant="ghost">
            <ImagePlus />
          </Button>

          {/* ✅ Show only one button */}
          {!isSignedIn ? (
            <SignInButton mode="modal" forceRedirectUrl="/workspaces">
              <Button disabled={!userInput}>
                <ArrowUp />
              </Button>
            </SignInButton>
          ) : (
            <Button
              disabled={!userInput || loading}
              onClick={CreateNewProject}
            >
              {loading ? (
                <Loader2Icon className="animate-spin" />
              ) : (
                <ArrowUp />
              )}
            </Button>
          )}
        </div>
      </div>

      {/* Suggestions */}
      <div className="mt-4 flex gap-3 flex-wrap justify-center">
        {suggestions.map((suggestion, index) => (
          <Button
            key={index}
            variant="outline"
            onClick={() => setUserInput(suggestion.prompt)}
          >
            <suggestion.icon className="mr-2" />
            {suggestion.label}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default Hero;

const generateRandomFrameNumber = () => {
  return Math.floor(Math.random() * 10000);
};
