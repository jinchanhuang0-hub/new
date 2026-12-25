"use client";

import { createElement, useEffect, useRef } from "react";
import { integration, isLiveSite } from "./adapter.mjs";
import { markup } from "./markup.mjs";
import { mountKeychains } from "./storefront.mjs";

const content = { __html: markup };
export default function KeychainPage({ production }) {
  const page = useRef(null);
  useEffect(() => {
    const root = page.current;
    const live = isLiveSite(production);
    // Defer setup past the development Strict Mode mount/cleanup pass.
    let dispose;
    const frame = requestAnimationFrame(() => {
      dispose = mountKeychains(root, live ? integration : null);
    });
    return () => {
      cancelAnimationFrame(frame);
      dispose?.();
      if (dispose && root.isConnected) {
        root.classList.remove("focused");
        root.innerHTML = markup;
      }
    };
  }, [production]);
  return createElement("div", { id: "keychain-page", ref: page, dangerouslySetInnerHTML: content });
}
