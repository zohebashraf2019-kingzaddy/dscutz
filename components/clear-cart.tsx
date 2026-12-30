"use client";
import { useEffect } from "react";
import { useCart } from "./cart";

export function ClearCart() {
  const { clear, count } = useCart();
  // Runs again if the saved cart loads after this mounts.
  useEffect(() => { if (count > 0) clear(); }, [clear, count]);
  return null;
}
