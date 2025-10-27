"use client";

import { useEffect } from "react";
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
import { toast } from "sonner";
import { useCompanyStore } from "@/storage/use-company-store";
import { companyInfoSchema, CompanyInfoFormData } from "@/schemas/company-schemas";

interface CompanyInfoFormProps {
  open: boolean;
  onClose: () => void;
}

export default function CompanyInfoForm({ open, onClose }: CompanyInfoFormProps) {
  const company = useCompanyStore((s) => s.company);
  const updateCompany = useCompanyStore((s) => s.updateCompany);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setValue
  } = useForm<CompanyInfoFormData>({
    resolver: zodResolver(companyInfoSchema),
    defaultValues: {
      nit: "",
      companyType: "",
      constitutionDate: "",
      companyEmail: "",
      phone: "",
      legalManager: "",
    }
  });

  // Reset form cuando se abre/cierra o cambia la company
  useEffect(() => {
    if (company && open) {
      setValue("nit", company.nit || "");
      setValue("companyType", company.companyType || "");
      setValue("constitutionDate", company.constitutionDate || "");
      setValue("companyEmail", company.companyEmail || "");
      setValue("phone", company.phone || "");
      setValue("legalManager", company.legalManager || "");
    } else if (!open) {
      // Resetear cuando se cierra
      reset();
    }
  }, [company, open, setValue, reset]);

  const onSubmit = async (data: CompanyInfoFormData) => {
    try {
      await updateCompany(data);
      toast.success("Información de la empresa guardada ✅");
      onClose();
    } catch (error) {
      toast.error("Error al guardar la información ❌");
      console.error(error);
    }
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Información General de la Empresa</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* NIT */}
            <div>
              <Label htmlFor="nit">NIT</Label>
              <Input
                id="nit"
                {...register("nit")}
                placeholder="Ej. 900123456"
              />
              {errors.nit && (
                <p className="text-red-500 text-xs mt-1">{errors.nit.message}</p>
              )}
            </div>

            {/* Tipo de Empresa */}
            <div>
              <Label htmlFor="companyType">Tipo de empresa</Label>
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
              <Label htmlFor="constitutionDate">Fecha de constitución</Label>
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
              <Label htmlFor="companyEmail">Correo empresarial</Label>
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
              <Label htmlFor="phone">Teléfono</Label>
              <Input
                id="phone"
                type="tel"
                {...register("phone")}
                placeholder="Ej. 3101234567"
              />
              {errors.phone && (
                <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>
              )}
            </div>

            {/* Representante Legal */}
            <div>
              <Label htmlFor="legalManager">Representante legal</Label>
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
