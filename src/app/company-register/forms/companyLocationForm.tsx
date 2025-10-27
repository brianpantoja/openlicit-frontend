"use client";

import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/shared/ui/dialog";
import { Button } from "@/shared/ui/button";
import { Label } from "@/shared/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/select";
import { Input } from "@/shared/ui/input";
import { toast } from "sonner";
import { useCompanyStore } from "@/storage/useCompanyStore";
import { colombiaLocations } from "@/shared/lib/colombiaLocations";

export default function CompanyLocationForm({ open, onClose }: { open: boolean; onClose: () => void }) {
  const company = useCompanyStore((s) => s.company);
  const updateLocation = useCompanyStore((s) => s.updateLocation);

  const [department, setdepartment] = useState("");
  const [municipality, setmunicipality] = useState("");
  const [minAmount, setminAmount] = useState("");
  const [maxAmount, setmaxAmount] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Llenar los campos al abrir
  useEffect(() => {
    if (company && open) {
      setdepartment(company.location?.department || "");
      setmunicipality(company.location?.municipality || "");
      setminAmount(company.location?.minAmount?.toString() || "");
      setmaxAmount(company.location?.maxAmount?.toString() || "");
    }
  }, [company, open]);

  const formatCurrency = (value: string) => {
    if (!value) return "";
    const numeric = parseInt(value.replace(/\D/g, ""));
    if (isNaN(numeric)) return "";
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0,
    }).format(numeric);
  };

  const handleCurrencyChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (v: string) => void
  ) => {
    const raw = e.target.value.replace(/[^\d]/g, "");
    setter(raw);
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!department) newErrors.department = "Selecciona un departamento.";
    if (!municipality) newErrors.municipality = "Selecciona un municipio.";
    if (!minAmount) newErrors.minAmount = "Ingresa una cuantía mínima.";
    if (!maxAmount) newErrors.maxAmount = "Ingresa una cuantía máxima.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validate()) {
      toast.warning("Por favor completa los campos requeridos ⚠️");
      return;
    }

    try {
      await updateLocation({
        department,
        municipality,
        minAmount: parseInt(minAmount),
        maxAmount: parseInt(maxAmount),
      });
      toast.success("Ubicación guardada correctamente ✅");
      onClose();
    } catch (error) {
      toast.error("Error al guardar la ubicación ❌");
      console.error(error);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Ubicación y Ámbito</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 gap-4 mt-4">
          {/* department */}
          <div>
            <Label htmlFor="department">Departamento</Label>
            <Select
              value={department}
              onValueChange={(val: string) => {
                setdepartment(val);
                setmunicipality("");
              }}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecciona un departamento" />
              </SelectTrigger>
              <SelectContent>
                {Object.keys(colombiaLocations).map((dep) => (
                  <SelectItem key={dep} value={dep}>
                    {dep}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.department && (
              <p className="text-red-500 text-xs mt-1">{errors.department}</p>
            )}
          </div>

          {/* municipality */}
          <div>
            <Label htmlFor="municipality">Municipio</Label>
            <Select
              value={municipality}
              onValueChange={setmunicipality}
              disabled={!department}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecciona un municipio" />
              </SelectTrigger>
              <SelectContent>
                {department &&
                  colombiaLocations[department]?.map((mun) => (
                    <SelectItem key={mun} value={mun}>
                      {mun}
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
            {errors.municipality && (
              <p className="text-red-500 text-xs mt-1">{errors.municipality}</p>
            )}
          </div>

          {/* Cuantías */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="minAmount">Cuantía mínima (COP)</Label>
              <Input
                id="minAmount"
                inputMode="numeric"
                value={formatCurrency(minAmount)}
                onChange={(e) => handleCurrencyChange(e, setminAmount)}
                placeholder="$0"
              />
              {errors.minAmount && (
                <p className="text-red-500 text-xs mt-1">{errors.minAmount}</p>
              )}
            </div>

            <div>
              <Label htmlFor="maxAmount">Cuantía máxima (COP)</Label>
              <Input
                id="maxAmount"
                inputMode="numeric"
                value={formatCurrency(maxAmount)}
                onChange={(e) => handleCurrencyChange(e, setmaxAmount)}
                placeholder="$0"
              />
              {errors.maxAmount && (
                <p className="text-red-500 text-xs mt-1">{errors.maxAmount}</p>
              )}
            </div>
          </div>

          <div className="flex justify-end mt-6">
            <Button onClick={handleSave}>Guardar</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
