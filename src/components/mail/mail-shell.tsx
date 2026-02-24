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
    <div className="flex flex-col h-screen">
      <ResizablePanelGroup
        orientation="horizontal"
        className="h-full items-stretch"
      >
        <ResizablePanel defaultSize={15}>
          <div className="flex flex-col h-full border-r">
            <Sidebar />
          </div>
        </ResizablePanel>

        <ResizableHandle withHandle />

        <ResizablePanel defaultSize={35}>
          <div className="flex flex-col h-full border-r">
            <EmailList />
          </div>
        </ResizablePanel>

        <ResizableHandle withHandle />

        <ResizablePanel defaultSize={50}>
          <div className="h-full overflow-auto">
            <EmailDetail />
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>

      <ComposeDialog />
    </div>
  );
}
