"use client";

import { useEffect, useState } from "react";

// Generate a persistent anonymous session ID
function getSessionId(): string {
  if (typeof window === "undefined") return "";
  let id = localStorage.getItem("clanker-session-id");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("clanker-session-id", id);
  }
  return id;
}

export function useSessionId() {
  const [sessionId, setSessionId] = useState("");

  useEffect(() => {
    setSessionId(getSessionId());
  }, []);

  return sessionId;
}
