"use client";

import { useState, useEffect } from "react";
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
import { useCompanyStore } from "@/storage/useCompanyStore";

interface CompanyInfoFormProps {
  open: boolean;
  onClose: () => void;
}

export default function CompanyInfoForm({
  open,
  onClose,
}: CompanyInfoFormProps) {
  const company = useCompanyStore((s) => s.company);
  const updateCompany = useCompanyStore((s) => s.updateCompany);

  const [formData, setFormData] = useState({
    nit: "",
    companyType: "",
    constitutionDate: "",
    companyEmail: "",
    phone: "",
    legalManager: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (company && open) {
      setFormData({
        nit: company.nit || "",
        companyType: company.companyType || "",
        constitutionDate: company.constitutionDate || "",
        companyEmail: company.companyEmail || "",
        phone: company.phone || "",
        legalManager: company.legalManager || "",
      });
    }
  }, [company, open]);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!/^\d{7,9}$/.test(formData.nit))
      newErrors.nit = "El NIT debe tener entre 7 y 9 dígitos.";
    if (!formData.companyType)
      newErrors.companyType = "Selecciona el tipo de empresa.";
    if (!formData.constitutionDate)
      newErrors.constitutionDate = "Ingresa una fecha.";
    if (new Date(formData.constitutionDate) > new Date())
      newErrors.constitutionDate = "La fecha no puede ser futura.";
    if (
      !/^[\w.%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(
        formData.companyEmail
      )
    )
      newErrors.companyEmail = "Correo inválido.";
    if (!/^\d{7,10}$/.test(formData.phone))
      newErrors.phone = "Teléfono inválido.";
    if (!formData.legalManager)
      newErrors.legalManager = "Campo requerido.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
  if (!validate()) {
    toast.warning("Faltan campos por completar o corregir ⚠️");
    return;
  }

  try {
    await updateCompany(formData);
    toast.success("Información de la empresa guardada ✅");
    onClose();
  } catch (error) {
    toast.error("Error al guardar la información ❌");
    console.error(error);
  }
};

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Información General de la Empresa</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div>
            <Label htmlFor="nit">NIT</Label>
            <Input
              id="nit"
              name="nit"
              value={formData.nit}
              onChange={handleChange}
              placeholder="Ej. 900123456"
            />
            {errors.nit && (
              <p className="text-red-500 text-xs mt-1">{errors.nit}</p>
            )}
          </div>

          <div>
            <Label htmlFor="companyType">Tipo de empresa</Label>
            <select
              id="companyType"
              name="companyType"
              value={formData.companyType}
              onChange={handleChange}
              className="border border-input bg-background rounded-md p-2 w-full"
            >
              <option value="">Selecciona...</option>
              <option value="SAS">S.A.S.</option>
              <option value="LTDA">Ltda.</option>
              <option value="SA">S.A.</option>
              <option value="ESAL">E.S.A.L.</option>
            </select>
            {errors.companyType && (
              <p className="text-red-500 text-xs mt-1">{errors.companyType}</p>
            )}
          </div>

          <div>
            <Label htmlFor="constitutionDate">Fecha de constitución</Label>
            <Input
              id="constitutionDate"
              name="constitutionDate"
              type="date"
              value={formData.constitutionDate}
              onChange={handleChange}
            />
            {errors.constitutionDate && (
              <p className="text-red-500 text-xs mt-1">
                {errors.constitutionDate}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="companyEmail">Correo empresarial</Label>
            <Input
              id="companyEmail"
              name="companyEmail"
              type="email"
              value={formData.companyEmail}
              onChange={handleChange}
              placeholder="empresa@correo.com"
            />
            {errors.companyEmail && (
              <p className="text-red-500 text-xs mt-1">
                {errors.companyEmail}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="phone">Teléfono</Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Ej. 3101234567"
            />
            {errors.phone && (
              <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
            )}
          </div>

          <div>
            <Label htmlFor="legalManager">Representante legal</Label>
            <Input
              id="legalManager"
              name="legalManager"
              value={formData.legalManager}
              onChange={handleChange}
              placeholder="Nombre completo"
            />
            {errors.legalManager && (
              <p className="text-red-500 text-xs mt-1">
                {errors.legalManager}
              </p>
            )}
          </div>
        </div>

        <div className="flex justify-end mt-6">
          <Button onClick={handleSave}>Guardar</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
