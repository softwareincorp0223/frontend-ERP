// src/components/Navbar.tsx
"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"
import { LogOut, Settings, User } from "lucide-react"

export function Navbar() {
  const user = {
    name: "Ángel Velázquez",
    email: "angel@example.com",
    avatar: "https://i.pravatar.cc/100",
    seccion: "Usuarios",
  }

  return (
    <header className="flex items-center justify-between px-6 py-3 bg-white shadow-sm border-b">
      {/* Logo o título */}
      <h1 className="text-lg font-semibold">{user.seccion}</h1>

      {/* Menú de usuario */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <div className="flex items-center gap-2 cursor-pointer">
            <Avatar>
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback>
                {user.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <span className="hidden md:block text-sm font-medium">
              {user.name}
            </span>
          </div>
        </DropdownMenuTrigger>

        <DropdownMenuContent className="w-48">
          <div className="px-3 py-2 border-b">
            <p className="text-sm font-medium">{user.name}</p>
            <p className="text-xs text-gray-500">{user.email}</p>
          </div>
          <DropdownMenuItem>
            <User className="w-4 h-4 mr-2" /> Perfil
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Settings className="w-4 h-4 mr-2" /> Configuración
          </DropdownMenuItem>
          <DropdownMenuItem className="text-red-500">
            <LogOut className="w-4 h-4 mr-2" /> Cerrar sesión
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  )
}
