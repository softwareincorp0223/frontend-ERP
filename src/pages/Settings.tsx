import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DashboardLayout } from "@/components/files/DashboardLayout"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function Settings() {
  const [darkMode, setDarkMode] = useState(false)
  const [accentColor, setAccentColor] = useState("#0d6efd")

  return (
    <DashboardLayout>
      <div className="grid gap-6 p-6 md:grid-cols-2">
        {/* Perfil */}
        <Card>
          <CardHeader>
            <CardTitle>Perfil</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <Avatar>
                <AvatarImage src="/avatar.jpg" />
                <AvatarFallback>AV</AvatarFallback>
              </Avatar>
              <Button variant="outline">Cambiar foto</Button>
            </div>
            <div className="flex flex-col gap-2">
              <Label>Nombre completo</Label>
              <Input placeholder="Angel Velazquez" />
            </div>
            <div className="flex flex-col gap-2">
              <Label>Correo electrónico</Label>
              <Input type="email" placeholder="angel@example.com" />
            </div>
            <div className="flex flex-col gap-2">
              <Label>Contraseña</Label>
              <Input type="password" placeholder="********" />
            </div>
            <Button className="mt-2">Guardar cambios</Button>
          </CardContent>
        </Card>

        {/* Preferencias */}
        <Card>
          <CardHeader>
            <CardTitle>Preferencias</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <Label>Modo oscuro</Label>
              <Switch checked={darkMode} onCheckedChange={setDarkMode} />
            </div>
            <div className="flex flex-col gap-2">
              <Label>Color de acento</Label>
              <input
                type="color"
                value={accentColor}
                onChange={(e) => setAccentColor(e.target.value)}
                className="w-12 h-8 rounded border-none cursor-pointer"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label>Idioma</Label>
              <select className="border rounded p-2">
                <option value="es">Español</option>
                <option value="en">Inglés</option>
              </select>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Seguridad */}
      <Card className="p-6 mt-6">
        <CardHeader>
          <CardTitle>Seguridad</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Button variant="destructive">Eliminar cuenta</Button>
          <Button>Cerrar sesión</Button>
        </CardContent>
      </Card>
    </DashboardLayout>
  )
}
