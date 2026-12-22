"use client";

import { useState } from "react";
import { email } from "@/config/portfolio";

export default function CopyEmail() {
  const [message, setMessage] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Email copied");
    } catch {
      const address = document.querySelector(".mail");
      if (address) window.getSelection()?.selectAllChildren(address);
      setMessage("Select the address and copy it manually.");
    }
  }

  return (
    <>
      <button type="button" onClick={copy}>
        Copy email
      </button>
      <span role="status">{message}</span>
    </>
  );
}
