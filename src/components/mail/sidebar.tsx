"use client";

import { useAtom, useSetAtom } from "jotai";
import { Mail, Send, FileText, Trash2, Archive, PenSquare } from "lucide-react";
import { activeFolderAtom, composeOpenAtom, selectedEmailIdAtom } from "@/store/mail-atoms";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const folders = [
  { id: "SENT", label: "Sent", icon: Send },
  { id: "DRAFT", label: "Drafts", icon: FileText },
  { id: "ARCHIVE", label: "Archive", icon: Archive },
  { id: "TRASH", label: "Trash", icon: Trash2 },
];

export function Sidebar() {
  const [activeFolder, setActiveFolder] = useAtom(activeFolderAtom);
  const setComposeOpen = useSetAtom(composeOpenAtom);
  const setSelectedId = useSetAtom(selectedEmailIdAtom);

  function handleFolderClick(id: string) {
    setActiveFolder(id);
    setSelectedId(null);
  }

  return (
    <div className="flex flex-col h-full p-3 gap-2">
      {/* Header */}
      <div className="flex items-center gap-2 px-2 py-1 mb-2">
        <Mail className="h-5 w-5" />
        <span className="font-semibold text-sm">Email Outreach</span>
      </div>

      {/* Compose button */}
      <Button
        size="sm"
        className="w-full justify-start gap-2"
        onClick={() => setComposeOpen(true)}
      >
        <PenSquare className="h-4 w-4" />
        Compose
      </Button>

      {/* Folders */}
      <nav className="flex flex-col gap-0.5 mt-2">
        {folders.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => handleFolderClick(id)}
            className={cn(
              "flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent",
              activeFolder === id && "bg-accent font-medium"
            )}
          >
            <Icon className="h-4 w-4 shrink-0" />
            {label}
          </button>
        ))}
      </nav>
    </div>
  );
}
