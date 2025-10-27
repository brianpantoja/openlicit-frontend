"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/shared/ui/dialog";
import { Button } from "@/shared/ui/button";
import { Label } from "@/shared/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/select";
import { Input } from "@/shared/ui/input";
import { toast } from "sonner";
import { useCompanyStore } from "@/storage/use-company-store";
import { useColombiaLocations } from "@/shared/hooks/use-colombia-locations";
import { companyLocationSchema, CompanyLocationFormData } from "@/schemas/company-schemas";

interface CompanyLocationFormProps {
  open: boolean;
  onClose: () => void;
}

export default function CompanyLocationForm({ open, onClose }: CompanyLocationFormProps) {
  const company = useCompanyStore((s) => s.company);
  const updateLocation = useCompanyStore((s) => s.updateLocation);
  const { departments, getMunicipalitiesByDepartment, loading } = useColombiaLocations();
  const [municipalities, setMunicipalities] = useState<string[]>([]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setValue,
    watch
  } = useForm<CompanyLocationFormData>({
    resolver: zodResolver(companyLocationSchema),
    defaultValues: {
      department: "",
      municipality: "",
      minAmount: 0,
      maxAmount: 0,
    }
  });

  const watchedDepartment = watch("department");

  // SOLUCIÓN SIMPLE: Cargar municipios solo cuando el diálogo se abre o cambia el departamento
  useEffect(() => {
    if (!open) return;

    const loadData = async () => {
      // Si hay company, establecer valores iniciales
      if (company?.location) {
        setValue("department", company.location.department || "");
        setValue("municipality", company.location.municipality || "");
        setValue("minAmount", company.location.minAmount || 0);
        setValue("maxAmount", company.location.maxAmount || 0);

        // Cargar municipios del departamento de la company
        if (company.location.department) {
          const munics = await getMunicipalitiesByDepartment(company.location.department);
          setMunicipalities(munics);
        }
      }
    };

    loadData();
  }, [open]); // SOLO dependencia de 'open'

  // Cargar municipios cuando el usuario cambia el departamento
  useEffect(() => {
    if (!watchedDepartment) {
      setMunicipalities([]);
      return;
    }

    const loadMunicipalities = async () => {
      const munics = await getMunicipalitiesByDepartment(watchedDepartment);
      setMunicipalities(munics);
    };

    loadMunicipalities();
  }, [watchedDepartment]); // SOLO dependencia de watchedDepartment

  const formatCurrency = (value: number) => {
    if (!value) return "";
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0,
    }).format(value);
  };

  const handleCurrencyInput = (e: React.ChangeEvent<HTMLInputElement>, field: "minAmount" | "maxAmount") => {
    const rawValue = e.target.value.replace(/[^\d]/g, "");
    const numericValue = rawValue ? parseInt(rawValue) : 0;
    setValue(field, numericValue);
  };

  const onSubmit = async (data: CompanyLocationFormData) => {
    try {
      await updateLocation(data);
      toast.success("Ubicación guardada correctamente ✅");
      onClose();
    } catch (error) {
      toast.error("Error al guardar la ubicación ❌");
      console.error(error);
    }
  };

  const handleClose = () => {
    reset();
    setMunicipalities([]);
    onClose();
  };

  const handleDepartmentChange = (value: string) => {
    setValue("department", value);
    setValue("municipality", "");
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Ubicación y Ámbito</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
          {/* Departamento */}
          <div>
            <Label htmlFor="department">Departamento</Label>
            <Select
              value={watchedDepartment}
              onValueChange={handleDepartmentChange}
              disabled={loading}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecciona un departamento" />
              </SelectTrigger>
              <SelectContent>
                {departments.map((dep) => (
                  <SelectItem key={dep} value={dep}>
                    {dep}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <input
              type="hidden"
              {...register("department")}
            />
            {errors.department && (
              <p className="text-red-500 text-xs mt-1">{errors.department.message}</p>
            )}
          </div>

          {/* Municipio */}
          <div>
            <Label htmlFor="municipality">Municipio</Label>
            <Select
              value={watch("municipality")}
              onValueChange={(value: string) => setValue("municipality", value)}
              disabled={!watchedDepartment}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecciona un municipio" />
              </SelectTrigger>
              <SelectContent>
                {municipalities.map((mun) => (
                  <SelectItem key={mun} value={mun}>
                    {mun}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <input
              type="hidden"
              {...register("municipality")}
            />
            {errors.municipality && (
              <p className="text-red-500 text-xs mt-1">{errors.municipality.message}</p>
            )}
          </div>

          {/* Cuantías */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="minAmount">Cuantía mínima (COP)</Label>
              <Input
                id="minAmount"
                inputMode="numeric"
                value={formatCurrency(watch("minAmount"))}
                onChange={(e) => handleCurrencyInput(e, "minAmount")}
                placeholder="$0"
              />
              {errors.minAmount && (
                <p className="text-red-500 text-xs mt-1">{errors.minAmount.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="maxAmount">Cuantía máxima (COP)</Label>
              <Input
                id="maxAmount"
                inputMode="numeric"
                value={formatCurrency(watch("maxAmount"))}
                onChange={(e) => handleCurrencyInput(e, "maxAmount")}
                placeholder="$0"
              />
              {errors.maxAmount && (
                <p className="text-red-500 text-xs mt-1">{errors.maxAmount.message}</p>
              )}
            </div>
          </div>

          <div className="flex justify-end mt-6">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Guardando..." : "Guardar"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
