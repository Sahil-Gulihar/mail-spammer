"use client";

import { useAtom, useAtomValue } from "jotai";
import { useEffect, useCallback } from "react";
import { activeFolderAtom, emailsAtom, filterAtom } from "@/store/mail-atoms";
import type { EmailSummary } from "@/types/email";

export function useEmails() {
  const activeFolder = useAtomValue(activeFolderAtom);
  const filter = useAtomValue(filterAtom);
  const [emails, setEmails] = useAtom(emailsAtom);

  const fetchEmails = useCallback(async () => {
    const params = new URLSearchParams({ folder: activeFolder });
    if (filter === "unread") params.set("isRead", "false");

    const res = await fetch(`/api/emails?${params.toString()}`);
    if (!res.ok) return;

    const data = (await res.json()) as { emails: EmailSummary[] };
    setEmails(data.emails);
  }, [activeFolder, filter, setEmails]);

  useEffect(() => {
    fetchEmails();
  }, [fetchEmails]);

  return { emails, refetch: fetchEmails };
}
