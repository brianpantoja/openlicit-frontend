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
    tipoEmpresa: "",
    fechaConstitucion: "",
    correoEmpresarial: "",
    telefono: "",
    representanteLegal: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (company && open) {
      setFormData({
        nit: company.nit || "",
        tipoEmpresa: company.tipoEmpresa || "",
        fechaConstitucion: company.fechaConstitucion || "",
        correoEmpresarial: company.correoEmpresarial || "",
        telefono: company.telefono || "",
        representanteLegal: company.representanteLegal || "",
      });
    }
  }, [company, open]);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!/^\d{7,9}$/.test(formData.nit))
      newErrors.nit = "El NIT debe tener entre 7 y 9 dígitos.";
    if (!formData.tipoEmpresa)
      newErrors.tipoEmpresa = "Selecciona el tipo de empresa.";
    if (!formData.fechaConstitucion)
      newErrors.fechaConstitucion = "Ingresa una fecha.";
    if (new Date(formData.fechaConstitucion) > new Date())
      newErrors.fechaConstitucion = "La fecha no puede ser futura.";
    if (
      !/^[\w.%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(
        formData.correoEmpresarial
      )
    )
      newErrors.correoEmpresarial = "Correo inválido.";
    if (!/^\d{7,10}$/.test(formData.telefono))
      newErrors.telefono = "Teléfono inválido.";
    if (!formData.representanteLegal)
      newErrors.representanteLegal = "Campo requerido.";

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
            <Label htmlFor="tipoEmpresa">Tipo de empresa</Label>
            <select
              id="tipoEmpresa"
              name="tipoEmpresa"
              value={formData.tipoEmpresa}
              onChange={handleChange}
              className="border border-input bg-background rounded-md p-2 w-full"
            >
              <option value="">Selecciona...</option>
              <option value="SAS">S.A.S.</option>
              <option value="LTDA">Ltda.</option>
              <option value="SA">S.A.</option>
              <option value="ESAL">E.S.A.L.</option>
            </select>
            {errors.tipoEmpresa && (
              <p className="text-red-500 text-xs mt-1">{errors.tipoEmpresa}</p>
            )}
          </div>

          <div>
            <Label htmlFor="fechaConstitucion">Fecha de constitución</Label>
            <Input
              id="fechaConstitucion"
              name="fechaConstitucion"
              type="date"
              value={formData.fechaConstitucion}
              onChange={handleChange}
            />
            {errors.fechaConstitucion && (
              <p className="text-red-500 text-xs mt-1">
                {errors.fechaConstitucion}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="correoEmpresarial">Correo empresarial</Label>
            <Input
              id="correoEmpresarial"
              name="correoEmpresarial"
              type="email"
              value={formData.correoEmpresarial}
              onChange={handleChange}
              placeholder="empresa@correo.com"
            />
            {errors.correoEmpresarial && (
              <p className="text-red-500 text-xs mt-1">
                {errors.correoEmpresarial}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="telefono">Teléfono</Label>
            <Input
              id="telefono"
              name="telefono"
              type="tel"
              value={formData.telefono}
              onChange={handleChange}
              placeholder="Ej. 3101234567"
            />
            {errors.telefono && (
              <p className="text-red-500 text-xs mt-1">{errors.telefono}</p>
            )}
          </div>

          <div>
            <Label htmlFor="representanteLegal">Representante legal</Label>
            <Input
              id="representanteLegal"
              name="representanteLegal"
              value={formData.representanteLegal}
              onChange={handleChange}
              placeholder="Nombre completo"
            />
            {errors.representanteLegal && (
              <p className="text-red-500 text-xs mt-1">
                {errors.representanteLegal}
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
