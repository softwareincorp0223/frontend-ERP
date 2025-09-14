"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface PaginatedTableProps<T> {
  columns: string[];
  data: T[];
  rowsPerPage?: number;
  renderCell?: (row: T, column: string, rowIndex: number) => React.ReactNode;
  renderCard?: (row: T, rowIndex: number) => React.ReactNode;
  onExport?: (format: string, data: T[]) => void; // opcional: callback para exportar
}

export function PaginatedTable<T>({
  columns,
  data,
  rowsPerPage = 6,
  renderCell,
  renderCard,
  onExport,
}: PaginatedTableProps<T>) {
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState<"table" | "cards">("table");
  const [selectedExport, setSelectedExport] = useState<string>(""); // formato seleccionado

  const totalPages = Math.ceil(data.length / rowsPerPage);
  const paginatedData = data.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  useEffect(() => {
    const savedView = localStorage.getItem("viewMode");
    if (savedView === "cards" || savedView === "table") {
      setViewMode(savedView);
    }
  }, []);

  const toggleView = (mode: "table" | "cards") => {
    setViewMode(mode);
    localStorage.setItem("viewMode", mode);
  };

  const handleExportClick = () => {
    if (!selectedExport) {
      console.log("Selecciona un formato de exportación primero.");
      return;
    }

    // Si el padre suministra onExport, lo usamos. Si no, por ahora hacemos console.log.
    if (onExport) {
      onExport(selectedExport, data);
    } else {
      console.log("Exportar como:", selectedExport, "-> datos:", data);
    }
  };

  return (
    <div>
      {/* 🔹 Controles superiores */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4 gap-2">
        {/* Botones de vista */}
        <div className="flex gap-2">
          <Button
            variant={viewMode === "table" ? "default" : "outline"}
            size="sm"
            onClick={() => toggleView("table")}
          >
            Tabla
          </Button>
          <Button
            variant={viewMode === "cards" ? "default" : "outline"}
            size="sm"
            onClick={() => toggleView("cards")}
          >
            Tarjetas
          </Button>
        </div>

        {/* Select de exportación + Botón Exportar (alineados a la derecha) */}
        <div className="flex items-center gap-2">
          <Select onValueChange={(value) => setSelectedExport(value)}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Exportar como..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="excel">Excel</SelectItem>
              <SelectItem value="csv">CSV</SelectItem>
              <SelectItem value="pdf">PDF</SelectItem>
            </SelectContent>
          </Select>

          <Button
            variant="secondary"
            size="sm"
            onClick={handleExportClick}
            disabled={!selectedExport}
            aria-label="Exportar datos"
          >
            Exportar
          </Button>
        </div>
      </div>

      {/* 🔹 Vista tabla o tarjetas */}
      {viewMode === "table" ? (
        <table className="w-full border-collapse border border-gray-200">
          <thead>
            <tr className="bg-gray-100 text-left">
              {columns.map((col) => (
                <th key={col} className="border border-gray-200 p-2">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedData.length > 0 ? (
              paginatedData.map((row, rowIndex) => (
                <tr key={rowIndex} className="hover:bg-gray-50">
                  {columns.map((col) => (
                    <td key={col} className="border border-gray-200 p-2">
                      {renderCell
                        ? renderCell(row, col, rowIndex)
                        : (row as any)[col.toLowerCase()]}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} className="text-center p-4">
                  No se encontraron datos
                </td>
              </tr>
            )}
          </tbody>
        </table>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {paginatedData.length > 0 ? (
            paginatedData.map((row, rowIndex) =>
              renderCard ? (
                renderCard(row, rowIndex)
              ) : (
                <div
                  key={rowIndex}
                  className="border rounded-lg p-4 shadow hover:shadow-md transition"
                >
                  {columns.map((col) => (
                    <p key={col}>
                      <strong>{col}:</strong> {(row as any)[col.toLowerCase()]}
                    </p>
                  ))}
                </div>
              )
            )
          ) : (
            <p className="text-center col-span-full">No se encontraron datos</p>
          )}
        </div>
      )}

      {/* 🔹 Paginación */}
      <div className="flex flex-col gap-2 mt-4 md:flex-row md:justify-between md:items-center">
        <span className="text-sm text-gray-600">
          Página {page} de {totalPages || 1}
        </span>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            Anterior
          </Button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
            <Button
              key={num}
              variant={page === num ? "default" : "outline"}
              size="sm"
              onClick={() => setPage(num)}
            >
              {num}
            </Button>
          ))}
          <Button
            variant="outline"
            size="sm"
            disabled={page === totalPages || totalPages === 0}
            onClick={() => setPage(page + 1)}
          >
            Siguiente
          </Button>
        </div>
      </div>
    </div>
  );
}
