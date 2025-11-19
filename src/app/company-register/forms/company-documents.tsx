"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/shared/ui/dialog";
import { Button } from "@/shared/ui/button";
import { Label } from "@/shared/ui/label";
import { Input } from "@/shared/ui/input";
import { toast } from "sonner";
import { useCompanyStore } from "@/storage/use-company-store";
import { Download, FileText, X } from "lucide-react";
import { useState } from "react";
import { z } from "zod"; 

interface CompanyDocumentsFormProps {
  open: boolean;
  onClose: () => void;
}

// ✅ NUEVO: Schema expandido con documentos de experiencia
const documentsSchema = z.object({
  // Documentos Legales
  legalDocument1: z.instanceof(File).optional(),
  legalDocument2: z.instanceof(File).optional(),
  legalDocument3: z.instanceof(File).optional(),
  
  // Documentos Financieros
  financialDocument1: z.instanceof(File).optional(),
  financialDocument2: z.instanceof(File).optional(),
  financialDocument3: z.instanceof(File).optional(),
  
  // Documentos Técnicos
  technicalDocument1: z.instanceof(File).optional(),
  technicalDocument2: z.instanceof(File).optional(),
  technicalDocument3: z.instanceof(File).optional(),

  // ✅ NUEVOS: Documentos de experiencia
  experienceCertificates: z.instanceof(File).optional(),
  financialStatements: z.instanceof(File).optional(),
  taxCertificates: z.instanceof(File).optional()
});

type DocumentsFormData = z.infer<typeof documentsSchema>;

export default function CompanyDocumentsForm({ open, onClose }: CompanyDocumentsFormProps) {
  const company = useCompanyStore((s) => s.company);
  const updateDocuments = useCompanyStore((s) => s.updateDocuments);
  const [filesToUpdate, setFilesToUpdate] = useState<{ [key: string]: File | null }>({});

  const {
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
    setValue,
    trigger
  } = useForm<DocumentsFormData>({
    resolver: zodResolver(documentsSchema), 
    defaultValues: {
      legalDocument1: undefined,
      legalDocument2: undefined,
      legalDocument3: undefined,
      financialDocument1: undefined,
      financialDocument2: undefined,
      financialDocument3: undefined,
      technicalDocument1: undefined,
      technicalDocument2: undefined,
      technicalDocument3: undefined,
      // ✅ NUEVOS
      experienceCertificates: undefined,
      financialStatements: undefined,
      taxCertificates: undefined
    }
  });

  const watchedFiles = watch();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, fieldName: keyof DocumentsFormData) => {
    const file = e.target.files?.[0];
    if (file) {
      setValue(fieldName, file);
      setFilesToUpdate(prev => ({ ...prev, [fieldName]: file }));
      trigger(fieldName);
    }
  };

  const handleRemoveFile = (fieldName: keyof DocumentsFormData) => {
    setValue(fieldName, undefined);
    setFilesToUpdate(prev => ({ ...prev, [fieldName]: null }));
    
    const fileInput = document.getElementById(fieldName) as HTMLInputElement;
    if (fileInput) fileInput.value = '';
  };

  const onSubmit = async () => {
    if (!company) return;

    try {
      const documentsToUpdate: { [key: string]: File | null } = {};
      
      // Agregar solo los archivos que han cambiado
      Object.keys(filesToUpdate).forEach(key => {
        if (filesToUpdate[key] !== undefined) {
          documentsToUpdate[key] = filesToUpdate[key];
        }
      });

      if (Object.keys(documentsToUpdate).length === 0) {
        toast.info("No hay cambios para guardar");
        onClose();
        return;
      }

      await updateDocuments(documentsToUpdate);
      toast.success("Documentos actualizados correctamente ✅");
      onClose();
      reset();
      setFilesToUpdate({});
    } catch (error) {
      toast.error("Error al guardar los documentos ❌");
      console.error(error);
    }
  };

  const handleClose = () => {
    reset();
    setFilesToUpdate({});
    onClose();
  };

  const getFileNameFromUrl = (url: string): string => {
    if (!url) return "Documento";
    
    try {
      const fileName = new URL(url).pathname.split('/').pop() || "Documento";
      const decodedFileName = decodeURIComponent(fileName);
      const parts = decodedFileName.split('-');
      
      return parts.length > 2 ? parts.slice(-1)[0] : 
             parts.length === 2 ? parts[1] : decodedFileName;
    } catch {
      const fileName = url.split('/').pop() || "Documento";
      const decodedFileName = decodeURIComponent(fileName);
      const parts = decodedFileName.split('-');
      
      return parts.length > 2 ? parts.slice(-1)[0] : 
             parts.length === 2 ? parts[1] : decodedFileName;
    }
  };

  const handleDownload = (fileUrl: string, fileName: string) => {
    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = fileName;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const renderPreview = (file: File | undefined, existingFileUrl?: string, fieldName?: keyof DocumentsFormData) => {
    if (file && fieldName) {
      return (
        <div className="mt-2 border rounded-md p-2 bg-blue-50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-blue-600" />
              <span className="text-sm text-blue-800 max-w-[200px] truncate" title={file.name}>
                {file.name}
              </span>
              <span className="text-xs text-blue-600">
                ({(file.size / 1024 / 1024).toFixed(2)} MB)
              </span>
            </div>
            <Button
              type="button"
              variant="ghost"
              className="h-6 w-6 p-0 text-red-500 hover:text-red-700 hover:bg-red-50"
              onClick={() => handleRemoveFile(fieldName)}
            >
              <X className="h-3 w-3" />
            </Button>
          </div>
          <p className="text-xs text-blue-600 mt-1">Nuevo archivo listo para subir</p>
        </div>
      );
    }

    if (existingFileUrl) {
      const fileName = getFileNameFromUrl(existingFileUrl);
      
      return (
        <div className="mt-2 border rounded-md p-2 bg-green-50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-green-600" />
              <span className="text-sm text-green-800 max-w-[200px] truncate" title={fileName}>
                {fileName}
              </span>
            </div>
            <Button
              type="button"
              variant="outline"
              className="flex items-center gap-1 h-8 px-3 text-xs"
              onClick={() => handleDownload(existingFileUrl, fileName)}
            >
              <Download className="h-3 w-3" />
              Descargar
            </Button>
          </div>
          <p className="text-xs text-green-600 mt-1">✓ Archivo ya cargado</p>
        </div>
      );
    }

    return null;
  };

  const renderDocumentSection = (title: string, fields: { id: keyof DocumentsFormData; label: string; description?: string }[]) => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-foreground border-b pb-2">{title}</h3>
      <div className="grid grid-cols-1 gap-4">
        {fields.map(({ id, label, description }) => (
          <div key={id}>
            <Label htmlFor={id}>{label}</Label>
            {description && (
              <p className="text-xs text-gray-500 mb-1">{description}</p>
            )}
            <Input 
              id={id}
              type="file" 
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(e) => handleFileChange(e, id)}
            />
            {renderPreview(
              watchedFiles[id], 
              company?.documents?.[`${id}Url` as keyof typeof company.documents] as string, 
              id
            )}
            {errors[id] && <p className="text-red-500 text-xs mt-1">{errors[id]?.message}</p>}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Documentos de la Empresa</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 mt-4">
          {/* Documentos Legales */}
          {renderDocumentSection("Documentos Legales", [
            { id: "legalDocument1", label: "Documento Legal 1" },
            { id: "legalDocument2", label: "Documento Legal 2" },
            { id: "legalDocument3", label: "Documento Legal 3" }
          ])}

          {/* Documentos Financieros */}
          {renderDocumentSection("Documentos Financieros", [
            { id: "financialDocument1", label: "Documento Financiero 1" },
            { id: "financialDocument2", label: "Documento Financiero 2" },
            { id: "financialDocument3", label: "Documento Financiero 3" }
          ])}

          {/* Documentos Técnicos */}
          {renderDocumentSection("Documentos Técnicos", [
            { id: "technicalDocument1", label: "Documento Técnico 1" },
            { id: "technicalDocument2", label: "Documento Técnico 2" },
            { id: "technicalDocument3", label: "Documento Técnico 3" }
          ])}

          {/* ✅ NUEVA SECCIÓN: Documentos de Experiencia */}
          {renderDocumentSection("Documentos de Experiencia y Capacidad", [
            { 
              id: "experienceCertificates", 
              label: "Certificados de Experiencia",
              description: "Certificados de contratos anteriores ejecutados" 
            },
            { 
              id: "financialStatements", 
              label: "Estados Financieros",
              description: "Estados financieros de los últimos 2 años" 
            },
            { 
              id: "taxCertificates", 
              label: "Certificados Tributarios",
              description: "Certificados de retención en la fuente, etc." 
            }
          ])}

          <div className="flex justify-end pt-4">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Guardando..." : "Guardar cambios"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
