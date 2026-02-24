"use client";

import dynamic from "next/dynamic";

export const MailShellClient = dynamic(
  () => import("./mail-shell").then((m) => m.MailShell),
  { ssr: false }
);
