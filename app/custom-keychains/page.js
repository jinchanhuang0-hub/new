import { createElement } from "react";
import KeychainPage from "./KeychainPage";
import "./keychains.css";

export const metadata = {
  title: "Custom Keychains with Your Logo | Bulk Orders from 50 | Unique Pin",
  description: "Compare six custom keychain styles for your brand. Order from 50 pieces and request a sample. Get a quote within one day after we confirm all project details.",
  robots: { index: false, follow: false },
};

export default function CustomKeychains() {
  return createElement(KeychainPage, { production: process.env.VERCEL_ENV === "production" });
}
