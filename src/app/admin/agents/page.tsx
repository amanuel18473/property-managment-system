"use client";

import { CreateAgentDialog } from "@/components/admin/agents/create-agent-dialog";

export default function AgentsPage() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Agents</h1>
        <CreateAgentDialog />
      </div>
      
      {/* TODO: Add agents list/table component here */}
      <div className="bg-card rounded-lg border p-4">
        <p className="text-muted-foreground">Agent list will be displayed here</p>
      </div>
    </div>
  );
} 