"use client";
import { Button } from "@/components/animate-ui/primitives/buttons/button";
import { Input } from "@/components/ui/input";
import { useSocket } from "../context/SocketProvider";
import { useState } from "react";
export default function Page() {
  const [message, setMessage] = useState("");
  const { sendMessage } = useSocket();
  return (
    <div className="w-full h-full min-w-screen min-h-screen flex items-center justify-center">
      <div className="flex flex-col items-center justify-center gap-3">
        <h1>Message Box</h1>
        <div className="flex items-center justify-center gap-3">
          <Input
            onChange={(e) => setMessage(e.target.value)}
            type="text"
            value={message}
            className="border-2 !px-2 border-gray-300 rounded-md p-10"
            placeholder="Type your message here..."
          />
          <Button
            onClick={(e) => {
              sendMessage(message);
              setMessage("");
            }}
            className="border-2 cursor-pointer !px-4 !py-1 rounded-md"
          >
            Send
          </Button>
        </div>
      </div>
    </div>
  );
}
