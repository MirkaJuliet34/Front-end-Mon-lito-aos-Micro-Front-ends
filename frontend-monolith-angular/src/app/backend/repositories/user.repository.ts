import { User } from '../../database/schemas/user.schema';

/**
 * @description Repositório de Usuários
 * Manipula diretamente a entidade do banco de dados dentro do monólito.
 */
export class UserRepository {
  private users: User[] = []; // Simulação de persistência direta para fins acadêmicos

  async findAll(): Promise<User[]> {
    return this.users;
  }

  async findById(id: number): Promise<User | undefined> {
    return this.users.find(user => user.id === id);
  }

  async save(user: User): Promise<User> {
    user.id = this.users.length + 1;
    this.users.push(user);
    return user;
  }
}
