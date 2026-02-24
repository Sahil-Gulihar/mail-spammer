"use client";

import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { Sidebar } from "./sidebar";
import { EmailList } from "./email-list";
import { EmailDetail } from "./email-detail";
import { ComposeDialog } from "./compose-dialog";

export function MailShell() {
  return (
    <>
      <ResizablePanelGroup
        orientation="horizontal"
        className="h-screen"
      >
        {/* Sidebar */}
        <ResizablePanel defaultSize={15} minSize={12} maxSize={25}>
          <div className="h-full border-r border-border">
            <Sidebar />
          </div>
        </ResizablePanel>

        <ResizableHandle />

        {/* Email List */}
        <ResizablePanel defaultSize={35} minSize={20} maxSize={50}>
          <div className="h-full border-r border-border">
            <EmailList />
          </div>
        </ResizablePanel>

        <ResizableHandle />

        {/* Email Detail */}
        <ResizablePanel defaultSize={50} minSize={25}>
          <EmailDetail />
        </ResizablePanel>
      </ResizablePanelGroup>

      <ComposeDialog />
    </>
  );
}
