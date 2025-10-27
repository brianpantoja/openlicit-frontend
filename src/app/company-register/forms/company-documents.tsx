"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/shared/ui/dialog";
import { Button } from "@/shared/ui/button";
import { Label } from "@/shared/ui/label";
import { Input } from "@/shared/ui/input";
import { toast } from "sonner";
import { useCompanyStore } from "@/storage/use-company-store";
import { companyDocumentsSchema, CompanyDocumentsFormData } from "@/schemas/company-schemas";

interface CompanyDocumentsFormProps {
  open: boolean;
  onClose: () => void;
}

export default function CompanyDocumentsForm({ open, onClose }: CompanyDocumentsFormProps) {
  const company = useCompanyStore((s) => s.company);
  const updateDocuments = useCompanyStore((s) => s.updateDocuments);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
    setValue,
    trigger
  } = useForm<CompanyDocumentsFormData>({
    resolver: zodResolver(companyDocumentsSchema),
    defaultValues: {
      rutFile: undefined,
      chamberCommerceFile: undefined,
      managerIdFile: undefined,
    }
  });

  // Observar los archivos para mostrar previews
  const watchedFiles = watch();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, fieldName: keyof CompanyDocumentsFormData) => {
    const file = e.target.files?.[0];
    if (file) {
      setValue(fieldName, file);
      trigger(fieldName); // Validar inmediatamente
    }
  };

  const onSubmit = async (data: CompanyDocumentsFormData) => {
    if (!company) return;

    try {
      await updateDocuments({
        rutFile: data.rutFile,
        chamberCommerceFile: data.chamberCommerceFile,
        managerIdFile: data.managerIdFile,
      });

      toast.success("Documentos cargados correctamente ✅");
      onClose();
      reset();
    } catch (error) {
      toast.error("Error al guardar los documentos ❌");
      console.error(error);
    }
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const renderPreview = (file: File | undefined) => {
    if (!file) return null;

    return (
      <div className="mt-2 border rounded-md p-2 bg-muted/30">
        {file.type.includes("pdf") ? (
          <p className="text-sm text-muted-foreground">📄 {file.name} - {(file.size / 1024 / 1024).toFixed(2)} MB</p>
        ) : (
          <div className="flex flex-col items-center">
            <img 
              src={URL.createObjectURL(file)} 
              alt="preview" 
              className="h-24 w-auto rounded-md object-contain mx-auto" 
            />
            <p className="text-sm text-muted-foreground mt-1">{file.name}</p>
          </div>
        )}
      </div>
    );
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Documentos Legales</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
          {/* RUT */}
          <div>
            <Label htmlFor="rutFile">RUT (PDF o imagen)</Label>
            <Input 
              id="rutFile"
              type="file" 
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(e) => handleFileChange(e, "rutFile")}
            />
            {renderPreview(watchedFiles.rutFile)}
            {errors.rutFile && (
              <p className="text-red-500 text-xs mt-1">{errors.rutFile.message}</p>
            )}
          </div>

          {/* Cámara de Comercio */}
          <div>
            <Label htmlFor="chamberCommerceFile">Cámara de Comercio</Label>
            <Input
              id="chamberCommerceFile"
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(e) => handleFileChange(e, "chamberCommerceFile")}
            />
            {renderPreview(watchedFiles.chamberCommerceFile)}
            {errors.chamberCommerceFile && (
              <p className="text-red-500 text-xs mt-1">{errors.chamberCommerceFile.message}</p>
            )}
          </div>

          {/* Cédula del Representante */}
          <div>
            <Label htmlFor="managerIdFile">Cédula del Representante Legal</Label>
            <Input
              id="managerIdFile"
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(e) => handleFileChange(e, "managerIdFile")}
            />
            {renderPreview(watchedFiles.managerIdFile)}
            {errors.managerIdFile && (
              <p className="text-red-500 text-xs mt-1">{errors.managerIdFile.message}</p>
            )}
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
