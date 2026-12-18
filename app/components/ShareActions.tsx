"use client";

import { useState } from "react";
import AppConfig from "../config/app";

interface Props {
  id: string;
  english: string;
  persian: string; // the Persian equivalent, or the meaning when there is none
}

const SIZE = 1080;

/** Draws a square card for Instagram or Telegram; the browser shapes the Persian text. */
async function drawCard({ english, persian }: Props): Promise<Blob | null> {
  const canvas = document.createElement("canvas");
  canvas.width = SIZE;
  canvas.height = SIZE;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  await document.fonts.ready;

  const bg = ctx.createLinearGradient(0, 0, SIZE, SIZE);
  bg.addColorStop(0, "#fff1f7");
  bg.addColorStop(1, "#eef6ff");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, SIZE, SIZE);
  ctx.fillStyle = "#f74697";
  ctx.fillRect(0, 0, SIZE, 16);

  const wrap = (text: string, font: string, maxWidth: number) => {
    ctx.font = font;
    const words = text.split(" ");
    const lines: string[] = [];
    let line = "";
    for (const w of words) {
      const next = line ? `${line} ${w}` : w;
      if (ctx.measureText(next).width > maxWidth && line) {
        lines.push(line);
        line = w;
      } else line = next;
    }
    if (line) lines.push(line);
    return lines;
  };

  ctx.textAlign = "center";
  ctx.direction = "ltr";
  ctx.fillStyle = "#111827";
  const enFont = "bold 76px system-ui, sans-serif";
  const enLines = wrap(english, enFont, SIZE - 160);
  let y = 360 - (enLines.length - 1) * 45;
  enLines.forEach((l) => {
    ctx.fillText(l, SIZE / 2, y);
    y += 92;
  });

  ctx.direction = "rtl";
  ctx.fillStyle = "#be185d";
  const faFont = "60px IRANSansX, Tahoma, sans-serif";
  const faLines = wrap(persian, faFont, SIZE - 180).slice(0, 4);
  y += 70;
  faLines.forEach((l) => {
    ctx.fillText(l, SIZE / 2, y);
    y += 86;
  });

  ctx.direction = "ltr";
  ctx.fillStyle = "#6b7280";
  ctx.font = "36px system-ui, sans-serif";
  ctx.fillText(AppConfig.url.replace("https://", ""), SIZE / 2, SIZE - 80);

  return new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
}

export default function ShareActions(props: Props) {
  const [status, setStatus] = useState<string | null>(null);
  const url = `${AppConfig.url}/idioms/${props.id}`;
  const text = `${props.english} = ${props.persian}`;

  const flash = (msg: string) => {
    setStatus(msg);
    setTimeout(() => setStatus(null), 2000);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${text}\n${url}`);
      flash("کپی شد");
    } catch {
      flash("کپی نشد");
    }
  };

  const shareCard = async () => {
    const blob = await drawCard(props);
    if (!blob) return flash("ساخت کارت ممکن نشد");
    const file = new File([blob], `${props.id}.png`, { type: "image/png" });
    if (navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file], text: `${text}\n${url}` });
        return;
      } catch {
        return; // the user closed the share sheet
      }
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = file.name;
    a.click();
    URL.revokeObjectURL(a.href);
    flash("کارت دانلود شد");
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" onClick={copy} className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm text-gray-700 hover:border-[#f74697]/50">
        کپی
      </button>
      <button type="button" onClick={shareCard} className="rounded-full bg-[#f74697] px-4 py-2 text-sm text-white hover:bg-[#e23583]">
        کارت اشتراک‌گذاری
      </button>
      <span className="text-sm text-gray-500" aria-live="polite">
        {status}
      </span>
    </div>
  );
}
