"use client";

import { useEffect, useState, useCallback } from "react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import { toast } from "sonner";
import { useCompanyStore } from "@/storage/use-company-store";
import { useColombiaLocations } from "@/shared/hooks/use-colombia-locations";
import {
  companyInfoSchema,
  CompanyInfoFormData,
} from "@/schemas/company-schemas";

interface CompanyInfoFormProps {
  open: boolean;
  onClose: () => void;
}

// Especializaciones predefinidas
const CONTRACT_SPECIALIZATIONS = [
  "Construcción",
  "Consultoría",
  "Tecnología",
  "Servicios Profesionales",
  "Obra Civil",
  "Infraestructura",
  "Suministros",
  "Mantenimiento",
  "Educación",
  "Salud",
];

// Regiones de operación
const OPERATING_REGIONS = [
  "Amazonas",
  "Antioquia",
  "Arauca",
  "Atlántico",
  "Bolívar",
  "Boyacá",
  "Caldas",
  "Caquetá",
  "Casanare",
  "Cauca",
  "Cesar",
  "Chocó",
  "Córdoba",
  "Cundinamarca",
  "Bogotá D.C.",
  "Guainía",
  "Guaviare",
  "Huila",
  "La Guajira",
  "Magdalena",
  "Meta",
  "Nariño",
  "Norte de Santander",
  "Putumayo",
  "Quindío",
  "Risaralda",
  "San Andrés",
  "Santander",
  "Sucre",
  "Tolima",
  "Valle del Cauca",
  "Vaupés",
  "Vichada",
  "Nacional",
];

export default function CompanyInfoForm({
  open,
  onClose,
}: CompanyInfoFormProps) {
  const company = useCompanyStore((s) => s.company);
  const updateCompany = useCompanyStore((s) => s.updateCompany);
  const { departments, getMunicipalitiesByDepartment, loading } =
    useColombiaLocations();
  const [municipalities, setMunicipalities] = useState<string[]>([]);
  const [selectedSpecializations, setSelectedSpecializations] = useState<
    string[]
  >([]);
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]);

  const { loadCompany } = useCompanyStore();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setValue,
    watch,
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
      sector: "",

      yearsOfExperience: undefined,
      unspscCodes: "",
      contractSpecializations: [],
      operatingRegions: [],
      financialCapacity: undefined,
      employeeCount: undefined,
      annualRevenue: undefined,
      previousContractsCount: undefined,
      maxContractValue: undefined,
    },
  });

  const watchedDepartment = watch("department");

  //Manejo de especializaciones
  const toggleSpecialization = (specialization: string) => {
    setSelectedSpecializations((prev) => {
      const newSelection = prev.includes(specialization)
        ? prev.filter((s) => s !== specialization)
        : [...prev, specialization];

      setValue("contractSpecializations", newSelection);
      return newSelection;
    });
  };

  // Manejo de regiones de operación
  const toggleRegion = (region: string) => {
    setSelectedRegions((prev) => {
      const newSelection = prev.includes(region)
        ? prev.filter((r) => r !== region)
        : [...prev, region];

      setValue("operatingRegions", newSelection);
      return newSelection;
    });
  };

  const loadMunicipalities = useCallback(
    async (department: string) => {
      const munics = await getMunicipalitiesByDepartment(department);
      setMunicipalities(munics);
    },
    [getMunicipalitiesByDepartment]
  );

  // Cargar datos iniciales
  useEffect(() => {
    if (company && open) {
      console.log("Cargando datos de empresa:", company);

      // Datos básicos
      setValue("companyName", company.companyName || "");
      setValue("nit", company.nit || "");
      setValue("companyType", company.companyType || "");
      setValue(
        "constitutionDate",
        company.constitutionDate
          ? new Date(company.constitutionDate).toISOString().split("T")[0]
          : ""
      );
      setValue("companyEmail", company.companyEmail || "");
      setValue("phone", company.phone || "");
      setValue("legalManager", company.legalManager || "");
      setValue("department", company.department || "");
      setValue("municipality", company.municipality || "");
      setValue("sector", company.sector || "");

      setValue("yearsOfExperience", company.yearsOfExperience || undefined);
      setValue("unspscCodes", "");
      setValue("financialCapacity", company.financialCapacity || undefined);
      setValue("employeeCount", company.employeeCount || undefined);
      setValue("annualRevenue", company.annualRevenue || undefined);
      setValue(
        "previousContractsCount",
        company.previousContractsCount || undefined
      );
      setValue("maxContractValue", company.maxContractValue || undefined);

      // Cargar selecciones múltiples
      if (company.contractSpecializations) {
        setSelectedSpecializations(company.contractSpecializations);
        setValue("contractSpecializations", company.contractSpecializations);
      }

      if (company.operatingRegions) {
        setSelectedRegions(company.operatingRegions);
        setValue("operatingRegions", company.operatingRegions);
      }

      // Cargar municipios si hay departamento
      if (company.department) {
        loadMunicipalities(company.department);
      }
    }
  }, [company, open, setValue, loadMunicipalities]);

  // Cargar municipios cuando cambia el departamento
  useEffect(() => {
    if (watchedDepartment && open) {
      loadMunicipalities(watchedDepartment);
    } else {
      setMunicipalities([]);
    }
  }, [watchedDepartment, open, loadMunicipalities]);

  const onSubmit = async (data: CompanyInfoFormData) => {
    try {
      console.log("Enviando datos:", data);

      const companyData = {
        ...data,
        contractSpecializations: selectedSpecializations,
        operatingRegions: selectedRegions,
        unspscCodes: data.unspscCodes ? [data.unspscCodes] : [],
      };

      await updateCompany(companyData);
      toast.success("Información de la empresa guardada ✅");
      handleClose();
      loadCompany();
    } catch (error: unknown) {
      console.error("Error al guardar:", error);

      // Manejo de errores
      if (error instanceof Error) {
        // Error específico de NIT duplicado
        if (
          error.message.includes("NIT") ||
          error.message.includes("registrado")
        ) {
          toast.error(error.message, {
            duration: 8000, // Mostrar por más tiempo
            action: {
              label: "Entendido",
              onClick: () => {},
            },
          });
        } else {
          toast.error(error.message || "Error al guardar la información ❌");
        }
      } else {
        toast.error("Error inesperado al guardar la información ❌");
      }

      console.log("Los datos del formulario se mantienen:", data);
    }
  };

  const handleClose = () => {
    reset();
    setMunicipalities([]);
    setSelectedSpecializations([]);
    setSelectedRegions([]);
    onClose();
  };

  const handleDepartmentChange = (value: string) => {
    setValue("department", value);
    setValue("municipality", "");
    setMunicipalities([]);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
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
                  <p className="text-red-500 text-xs mt-1">
                    {errors.companyName.message}
                  </p>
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
                  <p className="text-red-500 text-xs mt-1">
                    {errors.nit.message}
                  </p>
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
                  <option value="Persona Natural">Persona Natural</option>
                  <option value="Microempresa">Microempresa</option>
                </select>
                {errors.companyType && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.companyType.message}
                  </p>
                )}
              </div>

              {/* Fecha Constitución */}
              <div>
                <Label htmlFor="constitutionDate">
                  Fecha de constitución *
                </Label>
                <Input
                  id="constitutionDate"
                  type="date"
                  {...register("constitutionDate")}
                />
                {errors.constitutionDate && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.constitutionDate.message}
                  </p>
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
                  <p className="text-red-500 text-xs mt-1">
                    {errors.companyEmail.message}
                  </p>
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
                  <p className="text-red-500 text-xs mt-1">
                    {errors.phone.message}
                  </p>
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
                  <p className="text-red-500 text-xs mt-1">
                    {errors.legalManager.message}
                  </p>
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
                <input type="hidden" {...register("department")} />
                {errors.department && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.department.message}
                  </p>
                )}
              </div>

              {/* Municipio */}
              <div>
                <Label htmlFor="municipality">Municipio *</Label>
                <Select
                  value={watch("municipality")}
                  onValueChange={(value: string) =>
                    setValue("municipality", value)
                  }
                  disabled={!watchedDepartment || municipalities.length === 0}
                >
                  <SelectTrigger>
                    <SelectValue
                      placeholder={
                        !watchedDepartment
                          ? "Primero selecciona departamento"
                          : municipalities.length === 0
                          ? "Cargando municipios..."
                          : "Selecciona un municipio"
                      }
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {municipalities.map((mun: string) => (
                      <SelectItem key={mun} value={mun}>
                        {mun}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <input type="hidden" {...register("municipality")} />
                {errors.municipality && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.municipality.message}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* ✅ NUEVA SECCIÓN: EXPERIENCIA Y CAPACIDAD */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground border-b pb-2">
              Experiencia y Capacidad
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Años de Experiencia */}
              <div>
                <Label htmlFor="yearsOfExperience">Años de experiencia</Label>
                <Input
                  id="yearsOfExperience"
                  type="number"
                  min="0"
                  max="50"
                  {...register("yearsOfExperience", { valueAsNumber: true })}
                  placeholder="Ej: 5"
                />
                {errors.yearsOfExperience && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.yearsOfExperience.message}
                  </p>
                )}
              </div>

              {/* Número de Empleados */}
              <div>
                <Label htmlFor="employeeCount">Número de empleados</Label>
                <Input
                  id="employeeCount"
                  type="number"
                  min="0"
                  {...register("employeeCount", { valueAsNumber: true })}
                  placeholder="Ej: 25"
                />
                {errors.employeeCount && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.employeeCount.message}
                  </p>
                )}
              </div>

              {/* Contratos Anteriores */}
              <div>
                <Label htmlFor="previousContractsCount">
                  Contratos anteriores ejecutados
                </Label>
                <Input
                  id="previousContractsCount"
                  type="number"
                  min="0"
                  {...register("previousContractsCount", {
                    valueAsNumber: true,
                  })}
                  placeholder="Ej: 12"
                />
                {errors.previousContractsCount && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.previousContractsCount.message}
                  </p>
                )}
              </div>

              {/* Ingresos Anuales */}
              <div>
                <Label htmlFor="annualRevenue">Ingresos anuales (COP)</Label>
                <Input
                  id="annualRevenue"
                  type="number"
                  min="0"
                  step="1000000"
                  {...register("annualRevenue", { valueAsNumber: true })}
                  placeholder="Ej: 500000000"
                />
                {errors.annualRevenue && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.annualRevenue.message}
                  </p>
                )}
              </div>

              {/* Capacidad Financiera */}
              <div>
                <Label htmlFor="financialCapacity">
                  Capacidad financiera máxima (COP)
                </Label>
                <Input
                  id="financialCapacity"
                  type="number"
                  min="0"
                  step="1000000"
                  {...register("financialCapacity", { valueAsNumber: true })}
                  placeholder="Ej: 200000000"
                />
                {errors.financialCapacity && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.financialCapacity.message}
                  </p>
                )}
              </div>

              {/* Valor Máximo de Contrato */}
              <div>
                <Label htmlFor="maxContractValue">
                  Valor máximo de contrato (COP)
                </Label>
                <Input
                  id="maxContractValue"
                  type="number"
                  min="0"
                  step="1000000"
                  {...register("maxContractValue", { valueAsNumber: true })}
                  placeholder="Ej: 100000000"
                />
                {errors.maxContractValue && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.maxContractValue.message}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* ✅ NUEVA SECCIÓN: ESPECIALIZACIONES */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground border-b pb-2">
              Especializaciones
            </h3>

            {/* Especializaciones por Tipo de Contrato */}
            <div>
              <Label className="mb-3 block">
                Tipos de contrato especializados
              </Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {CONTRACT_SPECIALIZATIONS.map((specialization) => (
                  <button
                    key={specialization}
                    type="button"
                    onClick={() => toggleSpecialization(specialization)}
                    className={`p-3 rounded-lg border text-sm text-left transition-colors ${
                      selectedSpecializations.includes(specialization)
                        ? "bg-teal-100 border-teal-500 text-teal-800"
                        : "bg-gray-50 border-gray-300 text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {specialization}
                  </button>
                ))}
              </div>
              <input type="hidden" {...register("contractSpecializations")} />
            </div>

            {/* Regiones de Operación */}
            <div>
              <Label className="mb-3 block">Regiones donde opera</Label>
              <div className="max-h-48 overflow-y-auto grid grid-cols-2 md:grid-cols-3 gap-2">
                {OPERATING_REGIONS.map((region) => (
                  <button
                    key={region}
                    type="button"
                    onClick={() => toggleRegion(region)}
                    className={`p-2 rounded-lg border text-xs text-left transition-colors ${
                      selectedRegions.includes(region)
                        ? "bg-blue-100 border-blue-500 text-blue-800"
                        : "bg-gray-50 border-gray-300 text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {region}
                  </button>
                ))}
              </div>
              <input type="hidden" {...register("operatingRegions")} />
            </div>

            {/* Códigos UNSPSC */}
            <div>
              <Label htmlFor="unspscCodes">
                Códigos UNSPSC (separados por coma)
              </Label>
              <Input
                id="unspscCodes"
                {...register("unspscCodes")}
                placeholder="Ej: 72101500, 81111500, 83101500"
              />
              <p className="text-xs text-gray-500 mt-1">
                Ingresa los códigos UNSPSC de tus productos/servicios
                principales
              </p>
              {errors.unspscCodes && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.unspscCodes.message}
                </p>
              )}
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
                <p className="text-red-500 text-xs mt-1">
                  {errors.sector.message}
                </p>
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
