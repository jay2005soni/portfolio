"use client";

import { useEffect } from "react";

export default function VisitNotifier() {
  useEffect(() => {
    const key = "portfolio-visit-notified";

    if (sessionStorage.getItem(key)) {
      return;
    }

    sessionStorage.setItem(key, "true");

    fetch("/api/visit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        page: window.location.href,
        referrer: document.referrer,
      }),
      keepalive: true,
    }).catch(() => {
      sessionStorage.removeItem(key);
    });
  }, []);

  return null;
}
