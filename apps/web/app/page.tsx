"use client";
import { Button } from "@/components/animate-ui/primitives/buttons/button";
import { Input } from "@/components/ui/input";
import { useSocket } from "../context/SocketProvider";
import { useState } from "react";

export default function Page() {
  const [message, setMessage] = useState("");
  const { sendMessage, messages } = useSocket();

  return (
    <div className="w-full h-full min-w-screen min-h-screen flex items-center justify-center">
      <div className="flex flex-col items-center justify-center gap-4 w-full max-w-md px-4">
        <h1 className="text-xl font-medium tracking-tight text-neutral-800 dark:text-neutral-200">
          Message Box
        </h1>

        {/* Messages container */}
        <div
          className="w-full max-h-64 overflow-y-auto space-y-2
            scrollbar-thin scrollbar-thumb-neutral-300 dark:scrollbar-thumb-neutral-600 
            scrollbar-track-transparent hover:scrollbar-thumb-neutral-400 
            dark:hover:scrollbar-thumb-neutral-500
            [&::-webkit-scrollbar]:w-1.5
            [&::-webkit-scrollbar-track]:bg-transparent
            [&::-webkit-scrollbar-thumb]:bg-neutral-300
            [&::-webkit-scrollbar-thumb]:rounded-full
            dark:[&::-webkit-scrollbar-thumb]:bg-neutral-600
            [&::-webkit-scrollbar-thumb:hover]:bg-neutral-400
            dark:[&::-webkit-scrollbar-thumb:hover]:bg-neutral-500"
        >
          {messages.length === 0 ? (
            <p className="text-center text-sm text-neutral-400 py-4">
              No messages yet...
            </p>
          ) : (
            messages.map((msg, index) => (
              <div
                key={index}
                className="!px-4 cursor-pointer  !py-2.5  bg-neutral-50 dark:bg-neutral-800/50 
               rounded-lg text-sm text-neutral-700 dark:text-neutral-300
               border border-neutral-100 dark:border-neutral-700/50
               transition-all duration-200 hover:bg-neutral-100 
               dark:hover:bg-neutral-800"
              >
                {msg}
              </div>
            ))
          )}
        </div>

        {/* Input section */}
        <div className="flex items-center justify-center gap-3 w-full">
          <Input
            onChange={(e) => setMessage(e.target.value)}
            type="text"
            value={message}
            className="border border-neutral-200 dark:border-neutral-700 
                       rounded-lg !px-4 !py-2 text-sm
                       focus:ring-2 focus:ring-neutral-200 dark:focus:ring-neutral-700
                       transition-all duration-200"
            placeholder="Type your message..."
          />
          <Button
            onClick={() => {
              sendMessage(message);
              setMessage("");
            }}
            className=" !px-4 !py-2 text-sm font-medium rounded-lg
                       bg-neutral-900 dark:bg-neutral-100 
                       text-white dark:text-neutral-900
                       hover:bg-neutral-800 dark:hover:bg-neutral-200
                       transition-all duration-200 cursor-pointer"
          >
            Send
          </Button>
        </div>
      </div>
    </div>
  );
}
