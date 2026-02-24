import { atom } from "jotai";
import type { EmailSummary } from "@/types/email";

export const selectedEmailIdAtom = atom<string | null>(null);
export const activeFolderAtom = atom<string>("SENT");
export const filterAtom = atom<"all" | "unread">("all");
export const composeOpenAtom = atom<boolean>(false);
export const emailsAtom = atom<EmailSummary[]>([]);
