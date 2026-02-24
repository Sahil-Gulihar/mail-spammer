"use client";

import { useAtom } from "jotai";
import { filterAtom } from "@/store/mail-atoms";
import { useEmails } from "@/hooks/use-emails";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EmailListItem } from "./email-list-item";

export function EmailList() {
  const [filter, setFilter] = useAtom(filterAtom);
  const { emails } = useEmails();

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 py-2 border-b border-border">
        <Tabs value={filter} onValueChange={(v) => setFilter(v as "all" | "unread")}>
          <TabsList className="w-full">
            <TabsTrigger value="all" className="flex-1">All</TabsTrigger>
            <TabsTrigger value="unread" className="flex-1">
              Unread
              {emails.filter((e) => !e.isRead).length > 0 && (
                <span className="ml-1 text-xs bg-blue-500 text-white rounded-full px-1.5">
                  {emails.filter((e) => !e.isRead).length}
                </span>
              )}
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <ScrollArea className="flex-1">
        {emails.length === 0 ? (
          <p className="p-4 text-sm text-muted-foreground text-center">No emails</p>
        ) : (
          emails.map((email) => (
            <EmailListItem key={email.id} email={email} />
          ))
        )}
      </ScrollArea>
    </div>
  );
}
