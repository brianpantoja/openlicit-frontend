"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/shared/ui/dialog";
import { Button } from "@/shared/ui/button";
import { Label } from "@/shared/ui/label";
import { Input } from "@/shared/ui/input";
import { toast } from "sonner";
import { useCompanyStore } from "@/storage/useCompanyStore";

export default function CompanyDocumentsForm({ open, onClose }: { open: boolean; onClose: () => void }) {
  const company = useCompanyStore((s) => s.company);
  const updateDocuments = useCompanyStore((s) => s.updateDocuments);

  const [formData, setFormData] = useState({
    rutFile: null as File | null,
    camaraComercioFile: null as File | null,
    cedulaRepresentanteFile: null as File | null,
  });

  const [previews, setPreviews] = useState<Record<string, string | null>>({
    rutFile: null,
    camaraComercioFile: null,
    cedulaRepresentanteFile: null,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.rutFile) newErrors.rutFile = "Debe adjuntar el RUT.";
    if (!formData.camaraComercioFile) newErrors.camaraComercioFile = "Debe adjuntar la Cámara de Comercio.";
    if (!formData.cedulaRepresentanteFile) newErrors.cedulaRepresentanteFile = "Debe adjuntar la cédula del representante.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, files } = e.target;
    if (files && files[0]) {
      const file = files[0];
      setFormData((prev) => ({ ...prev, [name]: file }));

      // Crear preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviews((prev) => ({
          ...prev,
          [name]: file.type.includes("pdf") ? "pdf" : (reader.result as string),
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
  if (!company) return;
  if (!validate()) {
    toast.warning("Faltan documentos por adjuntar ⚠️");
    return;
  }

  try {
    await updateDocuments({
      rutFile: formData.rutFile!,
      camaraComercioFile: formData.camaraComercioFile!,
      cedulaRepresentanteFile: formData.cedulaRepresentanteFile!,
    });
    
    toast.success("Documentos cargados correctamente ✅");
    onClose();
  } catch (error) {
    toast.error("Error al guardar los documentos ❌");
    console.error(error);
  }
};

  const renderPreview = (name: keyof typeof previews) => {
    const value = previews[name];
    if (!value) return null;
    return (
      <div className="mt-2 border rounded-md p-2 bg-muted/30">
        {value === "pdf" ? (
          <p className="text-sm text-muted-foreground">📄 PDF cargado correctamente</p>
        ) : (
          <img src={value} alt="preview" className="h-24 w-auto rounded-md object-contain mx-auto" />
        )}
      </div>
    );
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Documentos Legales</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 gap-4 mt-4">
          {/* RUT */}
          <div>
            <Label htmlFor="rutFile">RUT (PDF o imagen)</Label>
            <Input id="rutFile" name="rutFile" type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={handleFileChange} />
            {renderPreview("rutFile")}
            {errors.rutFile && <p className="text-red-500 text-xs mt-1">{errors.rutFile}</p>}
          </div>

          {/* Cámara de Comercio */}
          <div>
            <Label htmlFor="camaraComercioFile">Cámara de Comercio</Label>
            <Input
              id="camaraComercioFile"
              name="camaraComercioFile"
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleFileChange}
            />
            {renderPreview("camaraComercioFile")}
            {errors.camaraComercioFile && <p className="text-red-500 text-xs mt-1">{errors.camaraComercioFile}</p>}
          </div>

          {/* Cédula del Representante */}
          <div>
            <Label htmlFor="cedulaRepresentanteFile">Cédula del Representante Legal</Label>
            <Input
              id="cedulaRepresentanteFile"
              name="cedulaRepresentanteFile"
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleFileChange}
            />
            {renderPreview("cedulaRepresentanteFile")}
            {errors.cedulaRepresentanteFile && <p className="text-red-500 text-xs mt-1">{errors.cedulaRepresentanteFile}</p>}
          </div>

          <div className="flex justify-end mt-6">
            <Button onClick={handleSave}>Guardar</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
