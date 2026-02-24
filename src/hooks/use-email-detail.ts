"use client";

import { useAtomValue, useSetAtom } from "jotai";
import { useEffect, useState } from "react";
import { selectedEmailIdAtom, emailsAtom } from "@/store/mail-atoms";
import type { EmailDetail } from "@/types/email";

export function useEmailDetail() {
  const selectedId = useAtomValue(selectedEmailIdAtom);
  const setEmails = useSetAtom(emailsAtom);
  const [detail, setDetail] = useState<EmailDetail | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!selectedId) {
      setDetail(null);
      return;
    }

    setLoading(true);
    fetch(`/api/emails/${selectedId}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: EmailDetail | null) => {
        setDetail(data);
        if (data) {
          // Update the email in the list to show it as read
          setEmails((prev) =>
            prev.map((e) => (e.id === data.id ? { ...e, isRead: true } : e))
          );
        }
      })
      .finally(() => setLoading(false));
  }, [selectedId, setEmails]);

  return { detail, loading };
}
