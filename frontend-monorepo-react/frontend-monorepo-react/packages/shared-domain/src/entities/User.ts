/**
 * @description Entidade de Usuário (Domínio)
 * Definição única da regra de negócio compartilhada entre Frontend e Backend.
 */
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'USER';
  createdAt: Date;
}

export type CreateUserDTO = Pick<User, 'name' | 'email'>;
