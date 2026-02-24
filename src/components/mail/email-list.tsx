"use client";

import { useAtom } from "jotai";
import { filterAtom } from "@/store/mail-atoms";
import { useEmails } from "@/hooks/use-emails";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { EmailListItem } from "./email-list-item";

export function EmailList() {
  const [filter, setFilter] = useAtom(filterAtom);
  const { emails } = useEmails();

  const unreadCount = emails.filter((e) => !e.isRead).length;
  const filtered = filter === "unread" ? emails.filter((e) => !e.isRead) : emails;

  return (
    <Tabs
      value={filter}
      onValueChange={(v) => setFilter(v as "all" | "unread")}
      className="flex flex-col h-full"
    >
      <div className="flex items-center px-4 py-2">
        <h1 className="text-xl font-bold">Sent</h1>
        <TabsList className="ml-auto">
          <TabsTrigger value="all" className="text-zinc-600 dark:text-zinc-200">
            All
          </TabsTrigger>
          <TabsTrigger value="unread" className="text-zinc-600 dark:text-zinc-200">
            Unread
            {unreadCount > 0 && (
              <span className="ml-1.5 rounded-full bg-blue-500 px-1.5 py-0.5 text-[10px] font-medium text-white">
                {unreadCount}
              </span>
            )}
          </TabsTrigger>
        </TabsList>
      </div>
      <Separator />
      <ScrollArea className="h-screen">
        <div className="flex flex-col gap-2 p-4 pt-0">
          {filtered.length === 0 ? (
            <p className="py-8 text-sm text-center text-muted-foreground">No emails</p>
          ) : (
            filtered.map((email) => (
              <EmailListItem key={email.id} email={email} />
            ))
          )}
        </div>
      </ScrollArea>
    </Tabs>
  );
}
