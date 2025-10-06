'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, type SubmitHandler, type Resolver } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useQuery, useMutation } from '@tanstack/react-query';
import { api } from '@/lib/axios';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const updateSchema = z.object({
  minContractValue: z.coerce.number().min(0, 'Debe ser un número válido'),
  maxContractValue: z.coerce.number().min(0, 'Debe ser un número válido'),
});

type UpdateFormData = z.infer<typeof updateSchema>;

export default function CompanyProfilePage() {
  const router = useRouter();

  const { data: company, isLoading } = useQuery({
    queryKey: ['company'],
    queryFn: async () => {
      const res = await api.get('/company/me', { withCredentials: true });
      return res.data || null; 
    },
    retry: false,
  });

  useEffect(() => {
  if (!isLoading && company === null) {
    router.push('/company-register');
  }
}, [isLoading, company, router]);


  const resolver = zodResolver(updateSchema) as unknown as Resolver<UpdateFormData>;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<UpdateFormData>({ resolver });

  useEffect(() => {
    if (company) {
      reset({
        minContractValue: company.minContractValue ?? 0,
        maxContractValue: company.maxContractValue ?? 0,
      });
    }
  }, [company, reset]);

  const mutation = useMutation({
    mutationFn: async (payload: UpdateFormData) => {
      const res = await api.put('/company', payload, { withCredentials: true });
      return res.data;
    },
    onSuccess: () => {
      console.log('Cuantías actualizadas');
    },
  });

  const onSubmit: SubmitHandler<UpdateFormData> = (data) => mutation.mutate(data);

  if (isLoading) return <p className="text-center mt-10">Cargando...</p>;
  if (!company) return null;

  return (
    <Card className="w-full max-w-3xl bg-cyan-50/60 backdrop-blur-md shadow-xl border border-cyan-100 rounded-2xl mx-auto mt-6">
      <CardContent className="p-8">
        <h1 className="text-2xl font-bold text-[#014452] mb-6 text-center">Perfil de Empresa</h1>

        {/* Información no editable */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-6 mb-8 text-gray-800">
          <p><strong>NIT:</strong> {company.nit}</p>
          <p><strong>Estado:</strong> {company.status}</p>
          <p><strong>Nombre:</strong> {company.name}</p>
          <p><strong>Razón Social:</strong> {company.razonSocial}</p>
          <p><strong>Identificador Tributario:</strong> {company.identificadorTributario}</p>
          <p><strong>Tipo Empresa:</strong> {company.tipoEmpresa}</p>
          <p><strong>Fecha Constitución:</strong> {new Date(company.fechaConstitucion).toLocaleDateString()}</p>
        </div>

        <hr className="border-cyan-200 mb-6" />

        {/* Form para cuantías */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <h2 className="text-lg font-semibold text-[#014452] mb-2">Editar cuantías</h2>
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

          <div className="flex justify-end pt-4">
            <Button
              type="submit"
              className="bg-[#014452] hover:bg-[#03636a] text-white shadow-md"
              disabled={isSubmitting || mutation.isPending}
            >
              {mutation.isPending ? 'Guardando...' : 'Actualizar Cuantías'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
