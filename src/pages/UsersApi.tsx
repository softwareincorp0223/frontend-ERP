"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DashboardLayout } from "@/components/files/DashboardLayout";
import { SidebarForm } from "@/components/files/SidebarForm";
import { useAppToast } from "@/hooks/Alerts";
import filterData from "@/functions/functions";

import { UserForm } from "@/components/forms/UserForm";
import { PaginatedTable } from "@/components/files/PaginatedTable";

type UserType = {
  id: number;
  name: string;
  email: string;
  role: string;
};

export default function Users() {
  const { notify } = useAppToast();

  const [users, setUsers] = useState<UserType[]>([]);
  const [search, setSearch] = useState("");

  const [editingUser, setEditingUser] = useState<UserType | null>(null);

  const API_URL = "https://example.com/api/users";

  // Cargar usuarios desde API
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get<UserType[]>(API_URL);
        setUsers(res.data);
      } catch (error) {
        notify({ type: "error", message: "Error al cargar usuarios." });
      }
    };
    fetchUsers();
  }, []);

  // Agregar usuario
  const handleAddUser = async (user: Omit<UserType, "id">) => {
    try {
      const res = await axios.post<UserType>(API_URL, user);
      setUsers([...users, res.data]);
      notify({ type: "success", message: "Usuario agregado correctamente." });
    } catch (error) {
      notify({ type: "error", message: "Error al agregar usuario." });
    }
  };

  // Editar usuario
  const handleEditUser = async (id: number, updatedUser: Omit<UserType, "id">) => {
    try {
      const res = await axios.put<UserType>(`${API_URL}/${id}`, updatedUser);
      setUsers(users.map((u) => (u.id === id ? res.data : u)));
      notify({ type: "success", message: "Usuario actualizado correctamente." });
      setEditingUser(null); // Cerrar sidebar
    } catch (error) {
      notify({ type: "error", message: "Error al actualizar usuario." });
    }
  };

  // Eliminar usuario
  const handleDeleteUser = async (id: number) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setUsers(users.filter((u) => u.id !== id));
      notify({ type: "success", message: "Usuario eliminado." });
    } catch (error) {
      notify({ type: "error", message: "Error al eliminar usuario." });
    }
  };

  const filteredUsers = filterData(users, search, ["name", "email", "role"]);

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <Card>
          <CardHeader className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <CardTitle>Lista de Usuarios</CardTitle>
            <div className="flex items-center gap-2">
              <Input
                placeholder="Buscar..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="max-w-sm"
              />

              {/* Agregar usuario */}
              <SidebarForm triggerLabel="Agregar Usuario" title="Agregar Usuario">
                <UserForm onSubmit={handleAddUser} />
              </SidebarForm>
            </div>
          </CardHeader>

          <CardContent>
            <PaginatedTable<UserType>
              columns={["Nombre", "Correo", "Rol", "Acciones"]}
              data={filteredUsers}
              rowsPerPage={5}
              renderCell={(user, column) => {
                if (column === "Acciones") {
                  return (
                    <div className="flex gap-2">
                      {/* Editar usuario */}
                      <SidebarForm
                        triggerLabel="Editar"
                        title={`Editar Usuario: ${user.name}`}
                        isOpen={editingUser?.id === user.id} // Mantener estado abierto
                        onOpenChange={(open) => {
                          if (!open) setEditingUser(null);
                        }}
                      >
                        <UserForm
                          initialValues={{
                            name: user.name,
                            email: user.email,
                            role: user.role,
                            password: "", // Dejar vacío para no mostrar contraseña
                          }}
                          onSubmit={(data) => handleEditUser(user.id, data)}
                        />
                      </SidebarForm>

                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDeleteUser(user.id)}
                      >
                        Eliminar
                      </Button>

                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() =>
                          notify({ type: "info", message: `Usuario: ${user.name}` })
                        }
                      >
                        Ver
                      </Button>
                    </div>
                  );
                }

                switch (column) {
                  case "Nombre":
                    return user.name;
                  case "Correo":
                    return user.email;
                  case "Rol":
                    return user.role;
                  default:
                    return null;
                }
              }}
            />
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
