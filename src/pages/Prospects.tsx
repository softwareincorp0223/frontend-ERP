"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DashboardLayout } from "@/components/files/DashboardLayout";
import { SidebarForm } from "@/components/files/SidebarForm";
import { useAppToast } from "@/hooks/Alerts";
import filterData  from "@/functions/functions"

import { ProspectForm } from "@/components/forms/ProspectForm";
import { PaginatedTable } from "@/components/files/PaginatedTable";

type UserType = {
  id: number;
  name: string;
  email: string;
  role: string;
};

export default function Users() {
  const { notify } = useAppToast();

  const [users, setUsers] = useState<UserType[]>([
    { id: 1, name: "Juan Pérez", email: "juan@example.com", role: "Admin" },
    { id: 2, name: "Ana López", email: "ana@example.com", role: "User" },
    { id: 3, name: "Ana López", email: "ana@example.com", role: "User" },
    { id: 4, name: "Ana López", email: "ana@example.com", role: "User" },
    { id: 5, name: "Ana López", email: "ana@example.com", role: "User" },
    { id: 6, name: "Ana López", email: "ana@example.com", role: "User" },
    { id: 7, name: "Ana López", email: "ana@example.com", role: "User" },
  ]);

  const [search, setSearch] = useState("");

  // Función para agregar usuario desde ProspectForm
  const handleAddUser = (user: Omit<UserType, "id">) => {
    const newUser: UserType = {
      id: users.length + 1,
      ...user,
    };
    setUsers([...users, newUser]);
    notify({ type: "success", message: "Prospectos agregado correctamente." });
  };

  // Función para eliminar usuario
  const handleDelete = (id: number) => {
    setUsers(users.filter((user) => user.id !== id));
    notify({ type: "success", message: "Prospectos eliminado." });
  };

  // Filtrar usuarios según búsqueda
  const filteredUsers = filterData(users, search, ["name", "email", "role"]);

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <Card>
          <CardHeader className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <CardTitle>Lista de Prospectos</CardTitle>
            <div className="flex items-center gap-2">
              {/* Input de búsqueda */}
              <Input
                placeholder="Buscar..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="max-w-sm"
              />

              {/* Botón que abre Sidebar con el formulario */}
              <SidebarForm triggerLabel="Agregar Prospectos" title="Agregar Prospectos">
                <ProspectForm onSubmit={handleAddUser} />
              </SidebarForm>
            </div>
          </CardHeader>

          <CardContent>
            {/* Tabla con paginación */}
            
            <PaginatedTable<UserType>
              columns={["Nombre", "Correo", "Rol", "Acciones"]}
              data={filteredUsers}
              rowsPerPage={6}
              renderCell={(user, column) => {
                if (column === "Acciones") {
                  return (
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">Editar</Button>
                      <Button variant="destructive" size="sm">Eliminar</Button>
                    </div>
                  );
                }
                switch (column) {
                  case "Nombre": return user.name;
                  case "Correo": return user.email;
                  case "Rol": return user.role;
                  default: return null;
                }
              }}
              renderCard={(user) => (
                <div className="border rounded-lg p-4 shadow hover:shadow-md transition">
                  <h3 className="font-bold">{user.name}</h3>
                  <p>{user.email}</p>
                  <p className="text-sm text-gray-500">{user.role}</p>
                  <div className="flex gap-2 mt-2">
                    <Button variant="outline" size="sm">Editar</Button>
                    <Button variant="destructive" size="sm">Eliminar</Button>
                  </div>
                </div>
              )}
            />

          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
