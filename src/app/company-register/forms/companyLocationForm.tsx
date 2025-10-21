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

  const [departamento, setDepartamento] = useState("");
  const [municipio, setMunicipio] = useState("");
  const [minCuantia, setMinCuantia] = useState("");
  const [maxCuantia, setMaxCuantia] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Llenar los campos al abrir
  useEffect(() => {
    if (company && open) {
      setDepartamento(company.location?.departamento || "");
      setMunicipio(company.location?.municipio || "");
      setMinCuantia(company.location?.minCuantia?.toString() || "");
      setMaxCuantia(company.location?.maxCuantia?.toString() || "");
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
    if (!departamento) newErrors.departamento = "Selecciona un departamento.";
    if (!municipio) newErrors.municipio = "Selecciona un municipio.";
    if (!minCuantia) newErrors.minCuantia = "Ingresa una cuantía mínima.";
    if (!maxCuantia) newErrors.maxCuantia = "Ingresa una cuantía máxima.";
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
        departamento,
        municipio,
        minCuantia: parseInt(minCuantia),
        maxCuantia: parseInt(maxCuantia),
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
          {/* Departamento */}
          <div>
            <Label htmlFor="departamento">Departamento</Label>
            <Select
              value={departamento}
              onValueChange={(val: string) => {
                setDepartamento(val);
                setMunicipio("");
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
            {errors.departamento && (
              <p className="text-red-500 text-xs mt-1">{errors.departamento}</p>
            )}
          </div>

          {/* Municipio */}
          <div>
            <Label htmlFor="municipio">Municipio</Label>
            <Select
              value={municipio}
              onValueChange={setMunicipio}
              disabled={!departamento}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecciona un municipio" />
              </SelectTrigger>
              <SelectContent>
                {departamento &&
                  colombiaLocations[departamento]?.map((mun) => (
                    <SelectItem key={mun} value={mun}>
                      {mun}
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
            {errors.municipio && (
              <p className="text-red-500 text-xs mt-1">{errors.municipio}</p>
            )}
          </div>

          {/* Cuantías */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="minCuantia">Cuantía mínima (COP)</Label>
              <Input
                id="minCuantia"
                inputMode="numeric"
                value={formatCurrency(minCuantia)}
                onChange={(e) => handleCurrencyChange(e, setMinCuantia)}
                placeholder="$0"
              />
              {errors.minCuantia && (
                <p className="text-red-500 text-xs mt-1">{errors.minCuantia}</p>
              )}
            </div>

            <div>
              <Label htmlFor="maxCuantia">Cuantía máxima (COP)</Label>
              <Input
                id="maxCuantia"
                inputMode="numeric"
                value={formatCurrency(maxCuantia)}
                onChange={(e) => handleCurrencyChange(e, setMaxCuantia)}
                placeholder="$0"
              />
              {errors.maxCuantia && (
                <p className="text-red-500 text-xs mt-1">{errors.maxCuantia}</p>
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
