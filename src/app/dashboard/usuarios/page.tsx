'use client';
import { ProtectedRoute } from '@/components/layout/ProtectedRoute';
import { useEffect, useState } from 'react';
import { getUsers } from '@/lib/api';

export default function UsuariosPage() {
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    getUsers().then(setUsers);
  }, []);

  return (
    <ProtectedRoute>
      <div style={{ padding: 20 }}>
        <h1>Usuarios</h1>
        <table border={1} cellPadding={8}>
          <thead>
            <tr>
              <th>ID</th><th>Nombre</th><th>Email</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ProtectedRoute>
  );
}
