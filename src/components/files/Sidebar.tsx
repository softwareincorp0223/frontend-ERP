// src/components/Sidebar.tsx
import { NavLink } from "react-router-dom"
import { Home, Settings, Users,UserStar} from "lucide-react"

export function Sidebar() {
  const items = [
    { name: "Login", to: "/login", icon: Home },
    { name: "Inicio", to: "/dashboard", icon: Home },
    { name: "Usuarios", to: "/users", icon: Users },
    { name: "Prospectos", to: "/prospects", icon: UserStar  },
    { name: "Configuración", to: "/settings", icon: Settings },
  ]

  return (
    <aside className="w-20 md:w-64 bg-gray-900 text-white flex flex-col p-4 space-y-4 transition-all duration-300">
      {/* Logo o título */}
      <div className="text-xl font-bold hidden md:block">Mi Dashboard</div>

      <nav className="flex flex-col space-y-1">
        {items.map(({ name, to, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center rounded-md px-3 py-2 text-sm transition-colors
              ${isActive ? "bg-gray-800 text-white" : "text-gray-300 hover:bg-gray-800 hover:text-white"}`
            }
          >
            <Icon className="w-5 h-5" />
            {/* Ocultar texto en tablets/móvil */}
            <span className="ml-2 hidden md:inline">{name}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
