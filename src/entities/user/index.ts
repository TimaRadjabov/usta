export type User = {
  id: string;
  name: string;
};

export const getUser = (): User => ({ id: '1', name: 'Demo user' });
