"use client";
import React, { useEffect, useState } from "react";
import PlaygroundHeader from "../_components/PlaygroundHeader";
import ChatSection from "../_components/ChatSection";
import WebsiteDesign from "../_components/WebsiteDesign";
import ElementSettingSection from "../_components/ElementSettingSection";
import { useParams, useSearchParams } from "next/navigation";
import axios from "axios";

export type Frame = {
  projectId: string;
  frameId: string;
  designCode: string;
  chatMessages: Messages[];
};

export type Messages = {
  role: string;
  content: string;
};

function PlayGround() {
  const { projectId } = useParams();
  const params = useSearchParams();
  const frameId = params.get("frameId");

  const [frameDetail, setFrameDetail] = useState<Frame>();

  useEffect(() => {
    frameId && GetFrameDetails();
  }, [frameId]);

  const GetFrameDetails = async () => {
    const result = await axios.get(
      "/api/frames?frameId=" + frameId + "&projectId=" + projectId
    );
    setFrameDetail(result.data);
  };

  const SendMessage = async (userInput: string) => {
    if (!frameId) return;

    const result = await axios.post("/api/chat", {
      projectId,
      frameId,
      message: userInput,
    });

    // Update UI immediately (optimistic update)
    setFrameDetail((prev) =>
      prev
        ? {
            ...prev,
            chatMessages: [
              ...prev.chatMessages,
              { role: "user", content: userInput },
              ...result.data.reply,
            ],
          }
        : prev
    );
  };

  return (
    <div className="h-screen w-full overflow-hidden">
      <PlaygroundHeader />

      <div className="flex h-[calc(100vh-60px)]">
        {/* Chat section */}
        <ChatSection
          messages={frameDetail?.chatMessages ?? []}
          unSend={(input: string) => SendMessage(input)}
        />

        {/* Web design section */}
        <WebsiteDesign />

        {/* Settings section */}
        <ElementSettingSection />
      </div>
    </div>
  );
}

export default PlayGround;
