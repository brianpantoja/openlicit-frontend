"use client";

import { useEffect, useState, useCallback } from "react"; // ✅ Agregado useCallback
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/select";
import { toast } from "sonner";
import { useCompanyStore } from "@/storage/use-company-store";
import { useColombiaLocations } from "@/shared/hooks/use-colombia-locations";
import { companyInfoSchema, CompanyInfoFormData } from "@/schemas/company-schemas";

interface CompanyInfoFormProps {
  open: boolean;
  onClose: () => void;
}

export default function CompanyInfoForm({ open, onClose }: CompanyInfoFormProps) {
  const company = useCompanyStore((s) => s.company);
  const updateCompany = useCompanyStore((s) => s.updateCompany);
  const { departments, getMunicipalitiesByDepartment, loading } = useColombiaLocations();
  const [municipalities, setMunicipalities] = useState<string[]>([]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setValue,
    watch,
    // ✅ CORREGIDO: Removido trigger que no se usaba
  } = useForm<CompanyInfoFormData>({
    resolver: zodResolver(companyInfoSchema),
    defaultValues: {
      companyName: "",
      nit: "",
      companyType: "",
      constitutionDate: "",
      companyEmail: "",
      phone: "",
      legalManager: "",
      department: "",
      municipality: "",
      sector: ""
    }
  });

  const watchedDepartment = watch("department");

  // ✅ CORREGIDO: useCallback para loadMunicipalities
  const loadMunicipalities = useCallback(async (department: string) => {
    const munics = await getMunicipalitiesByDepartment(department);
    setMunicipalities(munics);
  }, [getMunicipalitiesByDepartment]); // ✅ Dependencia incluida

  // Cargar datos iniciales y municipios - CORREGIDO
  useEffect(() => {
    if (company && open) {
      console.log("Cargando datos de empresa:", company);
      
      // ✅ CORREGIDO: Usar sector directamente en lugar de sectors[0].sector
      const sectorValue = company.sector || "";
      
      setValue("companyName", company.companyName || "");
      setValue("nit", company.nit || "");
      setValue("companyType", company.companyType || "");
      setValue("constitutionDate", company.constitutionDate ? new Date(company.constitutionDate).toISOString().split('T')[0] : "");
      setValue("companyEmail", company.companyEmail || "");
      setValue("phone", company.phone || "");
      setValue("legalManager", company.legalManager || "");
      setValue("department", company.department || "");
      setValue("municipality", company.municipality || "");
      setValue("sector", sectorValue);

      // Cargar municipios si hay departamento
      if (company.department) {
        loadMunicipalities(company.department);
      }
    }
  }, [company, open, setValue, loadMunicipalities]); // ✅ loadMunicipalities incluido

  // Cargar municipios cuando cambia el departamento - CORREGIDO
  useEffect(() => {
    if (watchedDepartment && open) {
      loadMunicipalities(watchedDepartment);
    } else {
      setMunicipalities([]);
    }
  }, [watchedDepartment, open, loadMunicipalities]); // ✅ loadMunicipalities incluido

  const onSubmit = async (data: CompanyInfoFormData) => {
    try {
      console.log("Enviando datos:", data);
      
      // ✅ CORREGIDO: Usar sector directamente
      const companyData = {
        ...data,
        sector: data.sector // ✅ Enviar como string simple
      };
      
      await updateCompany(companyData);
      toast.success("Información de la empresa guardada ✅");
      handleClose();
    } catch (error) {
      console.error("Error al guardar:", error);
      toast.error("Error al guardar la información ❌");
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
    setMunicipalities([]);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Información General de la Empresa</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 mt-4">
          {/* Información Básica */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground border-b pb-2">
              Información Básica
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Nombre de la Empresa */}
              <div className="md:col-span-2">
                <Label htmlFor="companyName">Nombre de la empresa *</Label>
                <Input
                  id="companyName"
                  {...register("companyName")}
                  placeholder="Ej: Mi Empresa SAS"
                />
                {errors.companyName && (
                  <p className="text-red-500 text-xs mt-1">{errors.companyName.message}</p>
                )}
              </div>

              {/* NIT */}
              <div>
                <Label htmlFor="nit">NIT *</Label>
                <Input
                  id="nit"
                  {...register("nit")}
                  placeholder="Ej: 900123456"
                />
                {errors.nit && (
                  <p className="text-red-500 text-xs mt-1">{errors.nit.message}</p>
                )}
              </div>

              {/* Tipo de Empresa */}
              <div>
                <Label htmlFor="companyType">Tipo de empresa *</Label>
                <select
                  id="companyType"
                  {...register("companyType")}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <option value="">Selecciona...</option>
                  <option value="SAS">S.A.S.</option>
                  <option value="LTDA">Ltda.</option>
                  <option value="SA">S.A.</option>
                  <option value="ESAL">E.S.A.L.</option>
                </select>
                {errors.companyType && (
                  <p className="text-red-500 text-xs mt-1">{errors.companyType.message}</p>
                )}
              </div>

              {/* Fecha Constitución */}
              <div>
                <Label htmlFor="constitutionDate">Fecha de constitución *</Label>
                <Input
                  id="constitutionDate"
                  type="date"
                  {...register("constitutionDate")}
                />
                {errors.constitutionDate && (
                  <p className="text-red-500 text-xs mt-1">{errors.constitutionDate.message}</p>
                )}
              </div>

              {/* Correo Empresarial */}
              <div>
                <Label htmlFor="companyEmail">Correo empresarial *</Label>
                <Input
                  id="companyEmail"
                  type="email"
                  {...register("companyEmail")}
                  placeholder="empresa@correo.com"
                />
                {errors.companyEmail && (
                  <p className="text-red-500 text-xs mt-1">{errors.companyEmail.message}</p>
                )}
              </div>

              {/* Teléfono */}
              <div>
                <Label htmlFor="phone">Teléfono *</Label>
                <Input
                  id="phone"
                  type="tel"
                  {...register("phone")}
                  placeholder="Ej: 3101234567"
                />
                {errors.phone && (
                  <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>
                )}
              </div>

              {/* Representante Legal */}
              <div className="md:col-span-2">
                <Label htmlFor="legalManager">Representante legal *</Label>
                <Input
                  id="legalManager"
                  {...register("legalManager")}
                  placeholder="Nombre completo"
                />
                {errors.legalManager && (
                  <p className="text-red-500 text-xs mt-1">{errors.legalManager.message}</p>
                )}
              </div>
            </div>
          </div>

          {/* Ubicación */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground border-b pb-2">
              Ubicación
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Departamento */}
              <div>
                <Label htmlFor="department">Departamento *</Label>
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
                <Label htmlFor="municipality">Municipio *</Label>
                <Select
                  value={watch("municipality")}
                  onValueChange={(value: string) => setValue("municipality", value)}
                  disabled={!watchedDepartment || municipalities.length === 0}
                >
                  <SelectTrigger>
                    <SelectValue placeholder={
                      !watchedDepartment 
                        ? "Primero selecciona departamento" 
                        : municipalities.length === 0
                        ? "Cargando municipios..."
                        : "Selecciona un municipio"
                    } />
                  </SelectTrigger>
                  <SelectContent>
                    {municipalities.map((mun: string) => (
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
            </div>
          </div>

          {/* Sector Económico */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground border-b pb-2">
              Sector Económico
            </h3>
            
            <div>
              <Label htmlFor="sector">Sector económico principal *</Label>
              <Input
                id="sector"
                {...register("sector")}
                placeholder="Ej: Construcción, Tecnología, Consultoría..."
              />
              {errors.sector && (
                <p className="text-red-500 text-xs mt-1">{errors.sector.message}</p>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={handleClose}>
              Cancelar
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Guardando..." : "Guardar"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
