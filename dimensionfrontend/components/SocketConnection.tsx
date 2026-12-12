"use client";

import { useEffect } from "react";
import { socket } from "@/lib/socket";

export function SocketConnection() {
  useEffect(() => {
    if (!socket) return;

    const handleMessage = (message: { text: string }) => {
      console.log("Message from another client:", message);
    };

    socket.on("chat:message", handleMessage);
    socket.connect();

    return () => {
      socket.off("chat:message", handleMessage);
      socket.disconnect();
    };
  }, []);

  return null;
}
