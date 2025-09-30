import MachinerySidebar from "@/components/layout/machinery-sidebar";
import SidebarContainer from "@/components/layout/sidebar-container";
import React from "react";

export default function Sidebar() {
  if(false)return (
    <div>
      <SidebarContainer>
        <MachinerySidebar />
      </SidebarContainer>
    </div>
  );

  return(<div><MachinerySidebar/></div>)
  
}
