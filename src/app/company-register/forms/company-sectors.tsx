"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/shared/ui/dialog";
import { Button } from "@/shared/ui/button";
import { Label } from "@/shared/ui/label";
import { ChevronDown, ChevronRight, Check } from "lucide-react";
import { toast } from "sonner";
import { useCompanyStore } from "@/storage/use-company-store";
import { ciiuTree } from "@/shared/lib/ciiu-tree";

interface CompanySectorsFormProps {
  open: boolean;
  onClose: () => void;
}

interface TreeNode {
  name: string;
  children?: TreeNode[] | string[];
}

export default function CompanySectorsForm({ open, onClose }: CompanySectorsFormProps) {
  const updateSectors = useCompanyStore((s) => s.updateSectors);

  const [selected, setSelected] = useState<string[]>([]);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggleExpand = (name: string) => {
    setExpanded((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const toggleSelect = (name: string) => {
    setSelected((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]
    );
  };

  const handleSave = async () => {
    if (selected.length === 0) {
      toast.warning("Selecciona al menos un sector económico ⚠️");
      return;
    }

    try {
      // Transformamos strings seleccionadas en objetos con la propiedad "sector"
      const sectors = selected.map((name) => ({ sector: name }));
      await updateSectors(sectors); 
      toast.success("Sectores guardados correctamente ✅");
      onClose();
    } catch (error) {
      toast.error("Error al guardar los sectores ❌");
      console.error(error);
    }
  };

  const renderTree = (nodes: TreeNode[] | string[], level = 0) => {
    return (
      <ul className="ml-2">
        {nodes.map((node, index) => {
          if (typeof node === "string") {
            return (
              <li
                key={index}
                className="flex items-center py-1 pl-6 cursor-pointer hover:text-primary transition"
                onClick={() => toggleSelect(node)}
              >
                <div
                  className={`mr-2 h-4 w-4 flex items-center justify-center rounded border ${
                    selected.includes(node)
                      ? "bg-primary text-white border-primary"
                      : "border-gray-400"
                  }`}
                >
                  {selected.includes(node) && <Check className="h-3 w-3" />}
                </div>
                <span className="text-sm">{node}</span>
              </li>
            );
          } else {
            const isOpen = expanded[node.name];
            const isSelected = selected.includes(node.name);
            return (
              <li key={index} className="mt-1">
                <div
                  className="flex items-center py-1 cursor-pointer hover:text-primary transition"
                  onClick={() => toggleExpand(node.name)}
                >
                  {isOpen ? (
                    <ChevronDown className="h-4 w-4 mr-1 text-muted-foreground" />
                  ) : (
                    <ChevronRight className="h-4 w-4 mr-1 text-muted-foreground" />
                  )}
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleSelect(node.name);
                    }}
                    className={`mr-2 h-4 w-4 flex items-center justify-center rounded border ${
                      isSelected ? "bg-primary text-white border-primary" : "border-gray-400"
                    }`}
                  >
                    {isSelected && <Check className="h-3 w-3" />}
                  </div>
                  <span className="font-medium text-sm">{node.name}</span>
                </div>

                {isOpen && node.children && (
                  <div className="ml-4 border-l border-gray-200 pl-2">
                    {renderTree(node.children as TreeNode[], level + 1)}
                  </div>
                )}
              </li>
            );
          }
        })}
      </ul>
    );
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Sectores Económicos (CIIU resumido)</DialogTitle>
        </DialogHeader>

        <div className="mt-2">
          <Label>Selecciona los sectores relacionados con tu empresa</Label>
          <div className="mt-3 max-h-[350px] overflow-y-auto rounded-md border p-3">
            {renderTree(ciiuTree)}
          </div>

          {selected.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {selected.map((item) => (
                <span
                  key={item}
                  className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md"
                >
                  {item}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="flex justify-end mt-6">
          <Button onClick={handleSave}>Guardar</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
