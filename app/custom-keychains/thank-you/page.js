import { createElement } from "react";
import { confirmation } from "./markup.mjs";
import "../keychains.css";

export const metadata = {
  title: "Thank You for Your Keychain Inquiry | Unique Pin",
  robots: { index: false, follow: false },
};

export default function KeychainConfirmation() {
  const html = process.env.VERCEL_ENV === "production"
    ? confirmation.replace(/<p class="preview-warning">[^<]*<\/p>/, "")
    : confirmation;
  return createElement("div", {id: "keychain-page", dangerouslySetInnerHTML: {__html: html}});
}
