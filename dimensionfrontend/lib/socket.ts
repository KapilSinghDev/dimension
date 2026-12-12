"use client";

import { io, Socket } from "socket.io-client";

const SOCKET_URL = "http://localhost:8000";

function createSocket(): Socket | null {
  if (typeof window === "undefined") {
    return null;
  }

  const instance = io(SOCKET_URL, {
    autoConnect: false,
  });

  instance.on("connect", () => {
    console.log("Connected with id:", instance.id);
  });

  instance.on("disconnect", (reason) => {
    console.log("Disconnected:", reason);
  });

  instance.on("connect_error", (err) => {
    console.error("Connection failed:", err.message);
  });

  return instance;
}

export const socket = createSocket();

export function sendMessage(text: string) {
  if (!socket) return;
  socket.emit("chat:message", { text }, (ack) => {
    console.log("Server acknowledged:", ack);
  });
}
