'use client';

import { useEffect } from 'react';
import { useForm, Controller, type SubmitHandler, type Resolver } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { useMutation } from '@tanstack/react-query';
import { api } from '../../lib/axios';
import { Calendar } from '../../components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../../components/ui/popover';
import { format } from 'date-fns';
import { CalendarIcon, Camera } from 'lucide-react';
import { useRouter } from 'next/navigation';

const companySchema = z.object({
  nit: z.string().min(5, 'El NIT es obligatorio'),
  status: z.enum(['activa', 'inactiva', 'suspendida', 'liquidada', 'apertura']),
  name: z.string().min(2, 'El nombre es obligatorio'),
  razonSocial: z.string().min(2, 'La razón social es obligatoria'),
  identificadorTributario: z.string().min(2, 'El identificador es obligatorio'),
  tipoEmpresa: z.enum(['persona natural', 's.a.s', 's.a', 's.r.l']),
  sector: z.string().min(1, 'El sector es obligatorio'),
  fechaConstitucion: z.preprocess(
    (val) => {
      if (!val) return undefined;
      if (val instanceof Date) return val;
      if (typeof val === 'string' || typeof val === 'number') {
        const d = new Date(val);
        return isNaN(d.getTime()) ? undefined : d;
      }
      if (Array.isArray(val) && val.length > 0 && val[0] instanceof Date) return val[0];
      return undefined;
    },
    z
      .date()
      .refine((d) => d <= new Date(), { message: 'La fecha no puede ser futura' })
      .refine((d) => !!d, { message: 'La fecha de constitución es obligatoria' })
  ),
  minContractValue: z.coerce.number().min(0, 'Debe ser un número válido'),
  maxContractValue: z.coerce.number().min(0, 'Debe ser un número válido'),
});

type CompanyFormData = z.infer<typeof companySchema>;

export default function CompanyRegisterForm({ defaultValues }: { defaultValues?: Partial<CompanyFormData> }) {
  const resolver = zodResolver(companySchema) as unknown as Resolver<CompanyFormData>;

  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CompanyFormData>({
    resolver,
  });

  useEffect(() => {
    if (!defaultValues) return;
    const prepared: Partial<CompanyFormData> = {
      ...defaultValues,
      fechaConstitucion: defaultValues.fechaConstitucion
        ? defaultValues.fechaConstitucion instanceof Date
          ? defaultValues.fechaConstitucion
          : new Date(defaultValues.fechaConstitucion as any)
        : undefined,
    };
    reset(prepared as Partial<CompanyFormData>);
  }, [defaultValues, reset]);

  const router = useRouter();

  const mutation = useMutation({
    mutationFn: async (payload: CompanyFormData) => {
      console.log('Enviando al backend:', payload);
      const res = await api.post('/company', payload, { withCredentials: true });
      return res.data;
    },
    onSuccess: (data) => {
      console.log('Empresa creada exitosamente:', data);
      router.push('/company-profile'); // o dashboard si prefieres
    },
    onError: (err: any) => {
      console.error('Error creando empresa:', err.response?.data || err);
      alert(err.response?.data?.message || 'Error al crear empresa');
    },
  });

  const onSubmit: SubmitHandler<CompanyFormData> = (data) => {
    console.log('Datos del formulario validados:', data);
    mutation.mutate(data);
  };

  // Mostrar errores Zod en consola
  useEffect(() => {
    if (Object.keys(errors).length > 0) {
      console.warn('Errores de validación:', errors);
    }
  }, [errors]);

  return (
    <Card className="w-full max-w-3xl bg-cyan-50/60 backdrop-blur-md shadow-xl border border-cyan-100 rounded-2xl mx-auto mt-6">
      <CardContent className="p-8">
        <h1 className="text-2xl font-bold text-[#014452] text-center mb-2">Perfil empresa</h1>
        <p className="text-center text-gray-600 mb-8">
          Antes de continuar, ingresa los datos de tu empresa
        </p>

        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="relative w-28 h-28 rounded-full bg-gray-100 border-2 border-cyan-200 flex items-center justify-center hover:bg-cyan-100 transition-colors cursor-pointer">
            <Camera className="w-8 h-8 text-gray-500" />
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Datos principales */}
          <section className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-[#014452] mb-1">NIT *</label>
                <Input {...register('nit')} className="bg-cyan-100/60 hover:bg-cyan-100" />
                {errors.nit && <p className="text-red-500 text-sm">{errors.nit.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#014452] mb-1">Estado *</label>
                <select {...register('status')} className="w-full rounded-md border border-cyan-300 bg-cyan-100/60 hover:bg-cyan-100 p-2">
                  <option value="">Selecciona</option>
                  <option value="activa">Activa</option>
                  <option value="inactiva">Inactiva</option>
                  <option value="suspendida">Suspendida</option>
                  <option value="liquidada">Liquidada</option>
                  <option value="apertura">Apertura</option>
                </select>
                {errors.status && <p className="text-red-500 text-sm">{errors.status.message}</p>}
              </div>
            </div>
          </section>

          {/* Información general */}
          <section className="space-y-4">
            <h2 className="text-lg font-bold text-[#014452]">Información general</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-[#014452] mb-1">Nombre empresa *</label>
                <Input {...register('name')} className="bg-cyan-100/60 hover:bg-cyan-100" />
                {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#014452] mb-1">Tipo empresa *</label>
                <select {...register('tipoEmpresa')} className="w-full rounded-md border border-cyan-300 bg-cyan-100/60 hover:bg-cyan-100 p-2">
                  <option value="">Selecciona</option>
                  <option value="persona natural">Persona Natural</option>
                  <option value="s.a.s">S.A.S</option>
                  <option value="s.a">S.A</option>
                  <option value="s.r.l">S.R.L</option>
                </select>
                {errors.tipoEmpresa && <p className="text-red-500 text-sm">{errors.tipoEmpresa.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#014452] mb-1">Razón social *</label>
                <Input {...register('razonSocial')} className="bg-cyan-100/60 hover:bg-cyan-100" />
                {errors.razonSocial && <p className="text-red-500 text-sm">{errors.razonSocial.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#014452] mb-1">Sector *</label>
                <Input {...register('sector')} className="bg-cyan-100/60 hover:bg-cyan-100" placeholder="Ej: Tecnología, Construcción..." />
                {errors.sector && <p className="text-red-500 text-sm">{errors.sector.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#014452] mb-1">Fecha constitución *</label>
                <Controller
                  name="fechaConstitucion"
                  control={control}
                  render={({ field }) => (
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button type="button" variant="outline" className="w-full justify-start bg-cyan-100/60 hover:bg-cyan-100 text-left font-normal">
                          {field.value ? format(field.value as Date, 'dd/MM/yyyy') : <span>Selecciona una fecha</span>}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value as Date | undefined}
                          onSelect={(val) => {
                            const selected = Array.isArray(val) ? (val[0] as Date | undefined) : (val as Date | null | undefined);
                            field.onChange(selected ?? undefined);
                          }}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  )}
                />
                {errors.fechaConstitucion && <p className="text-red-500 text-sm">{errors.fechaConstitucion.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#014452] mb-1">Identificador tributario *</label>
                <Input {...register('identificadorTributario')} className="bg-cyan-100/60 hover:bg-cyan-100" />
                {errors.identificadorTributario && <p className="text-red-500 text-sm">{errors.identificadorTributario.message}</p>}
              </div>
            </div>
          </section>

          {/* Cuantías */}
          <section>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-[#014452] mb-1">Monto mínimo</label>
                <Input type="number" {...register('minContractValue')} className="bg-cyan-100/60 hover:bg-cyan-100" />
                {errors.minContractValue && <p className="text-red-500 text-sm">{errors.minContractValue.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#014452] mb-1">Monto máximo</label>
                <Input type="number" {...register('maxContractValue')} className="bg-cyan-100/60 hover:bg-cyan-100" />
                {errors.maxContractValue && <p className="text-red-500 text-sm">{errors.maxContractValue.message}</p>}
              </div>
            </div>
          </section>

          {/* Botones */}
          <div className="flex justify-end gap-4 pt-4">
            <Button
              type="button"
              variant="outline"
              className="bg-white text-[#014452] border border-[#014452] hover:bg-cyan-100"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              className="bg-[#014452] hover:bg-[#03636a] text-white shadow-md"
              disabled={isSubmitting || mutation.isPending}
            >
              {mutation.isPending ? 'Guardando...' : 'Guardar y continuar'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
