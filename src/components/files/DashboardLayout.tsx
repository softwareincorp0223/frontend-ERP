// src/components/DashboardLayout.tsx
import { Sidebar } from "./Sidebar"
import { Navbar } from "./Navbar"
import { ReactNode } from "react"
import { Toaster } from "sonner" 

export function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen">  {/* <-- cambia h-screen por min-h-screen */}
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 md:p-6 bg-gray-100 overflow-y-auto"> {/* <-- agrega overflow-y-auto */}
          {children}
        </main>
        <Toaster />
      </div>
    </div>
  )
}
