"use client";
import { useEffect, useState } from "react";
import { referralLink, shareText } from "@/lib/site";
import { track } from "@/lib/track";

export default function ShareBox({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);
  useEffect(() => setCanShare(typeof navigator !== "undefined" && typeof navigator.share === "function"), []);
  const nativeShare = async () => {
    try {
      await navigator.share({ title: "jain.dating", text: shareText(code), url: referralLink(code) });
      track("share", undefined, "native");
    } catch { /* closed the share sheet */ }
  };
  const link = referralLink(code);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
    } catch {
      const el = document.getElementById("reflink") as HTMLInputElement | null;
      el?.select();
      document.execCommand("copy");
    }
    track("share", undefined, "copy");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div>
      <div className="reflink">
        <input id="reflink" readOnly value={link} aria-label="Your invite link" onFocus={(e) => e.currentTarget.select()} />
        <button type="button" className="btn ghost sm" onClick={copy}>{copied ? "Copied" : "Copy link"}</button>
      </div>
      <div className="share-row">
        <a className="btn wa" href={`https://wa.me/?text=${encodeURIComponent(shareText(code))}`} target="_blank" rel="noopener"
          onClick={() => track("share", undefined, "whatsapp")}>
          Share on WhatsApp
        </a>
        {canShare && (
          <button type="button" className="btn ghost" onClick={nativeShare}>More ways to share</button>
        )}
      </div>
    </div>
  );
}
