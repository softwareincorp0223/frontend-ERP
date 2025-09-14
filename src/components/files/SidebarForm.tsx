import { ReactNode } from "react"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

interface SidebarFormProps {
  triggerLabel: string
  title: string
  children: ReactNode
}

export function SidebarForm({ triggerLabel, title, children }: SidebarFormProps) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-sm text-sm hover:bg-blue-700 whitespace-nowrap inline-block min-w-max">
          {triggerLabel}
        </button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[400px] sm:w-[500px] py-2 px-4">
        <SheetHeader className="px-0 pb-0">
          <SheetTitle className="text-xl">{title}</SheetTitle>
        </SheetHeader>
        <div className="mt-4">{children}</div>
      </SheetContent>
    </Sheet>
  )
}
