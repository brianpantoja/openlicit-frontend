export async function getDashboardData() {
  return {
    stats: {
      totalUsers: 50,
      activeUsers: 35,
    },
  };
}

export async function getUsers() {
  return [
    { id: 1, name: 'Juan', email: 'juan@test.com' },
    { id: 2, name: 'Ana', email: 'ana@test.com' },
  ];
}
