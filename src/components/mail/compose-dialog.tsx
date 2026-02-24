"use client";

import { useState } from "react";
import { useAtom, useSetAtom } from "jotai";
import { toast } from "sonner";
import { composeOpenAtom, emailsAtom } from "@/store/mail-atoms";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { EmailSummary } from "@/types/email";

export function ComposeDialog() {
  const [open, setOpen] = useAtom(composeOpenAtom);
  const setEmails = useSetAtom(emailsAtom);

  const [to, setTo] = useState("");
  const [cc, setCc] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);

  function reset() {
    setTo("");
    setCc("");
    setSubject("");
    setBody("");
  }

  async function handleSend() {
    const toArr = to.split(",").map((s) => s.trim()).filter(Boolean);
    const ccArr = cc.split(",").map((s) => s.trim()).filter(Boolean);

    if (toArr.length === 0) {
      toast.error("Please enter at least one recipient");
      return;
    }
    if (!subject.trim()) {
      toast.error("Subject is required");
      return;
    }

    setSending(true);
    try {
      const res = await fetch("/api/emails", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          from: `${process.env.NEXT_PUBLIC_FROM_NAME} <${process.env.NEXT_PUBLIC_FROM_EMAIL}>`,
          to: toArr,
          cc: ccArr.length > 0 ? ccArr : undefined,
          subject: subject.trim(),
          text: body.trim() || undefined,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        toast.error(err.error ?? "Failed to send");
        return;
      }

      const newEmail: EmailSummary = await res.json();
      setEmails((prev) => [newEmail, ...prev]);
      toast.success("Email sent!");
      setOpen(false);
      reset();
    } catch {
      toast.error("Network error");
    } finally {
      setSending(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (!v) reset(); }}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>New Email</DialogTitle>
        </DialogHeader>

        <div className="grid gap-3 py-2">
          <div className="grid gap-1.5">
            <Label htmlFor="to">To</Label>
            <Input
              id="to"
              placeholder="recipient@example.com"
              value={to}
              onChange={(e) => setTo(e.target.value)}
            />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="cc">Cc</Label>
            <Input
              id="cc"
              placeholder="cc@example.com (comma separated)"
              value={cc}
              onChange={(e) => setCc(e.target.value)}
            />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="subject">Subject</Label>
            <Input
              id="subject"
              placeholder="Subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="body">Message</Label>
            <Textarea
              id="body"
              placeholder="Write your message…"
              rows={8}
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => { setOpen(false); reset(); }}>
            Cancel
          </Button>
          <Button onClick={handleSend} disabled={sending}>
            {sending ? "Sending…" : "Send"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
