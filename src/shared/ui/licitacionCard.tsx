'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './card';

interface LicitacionCardProps {
  licitacion: {
    id: string;
    objeto: string;
    detalle: string;
    entidad: string;
    sector: string;
    valor?: number | null;
    urlSecop: string;
  };
}

export const LicitacionCard = ({ licitacion }: LicitacionCardProps) => {
  return (
    <Card className="hover:shadow-md transition">
      <CardHeader>
        <CardTitle>{licitacion.objeto}</CardTitle>
        <CardDescription>{licitacion.detalle}</CardDescription>
      </CardHeader>

      <CardContent>
        <p className="text-sm">
          <strong>Entidad:</strong> {licitacion.entidad} | <strong>Sector:</strong> {licitacion.sector}
        </p>
        <p className="text-sm">
          <strong>Valor:</strong> {licitacion.valor ? `$${licitacion.valor}` : 'No disponible'}
        </p>
      </CardContent>

      <CardFooter>
        <a
          href={licitacion.urlSecop}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 underline text-sm"
        >
          Ver en SECOP
        </a>
      </CardFooter>
    </Card>
  );
};
