import { UserRepository } from '../repositories/user.repository';
import { User } from '../../database/schemas/user.schema';

/**
 * @description Serviço de Autenticação
 * Contém a lógica de negócio acoplada ao repositório e à entidade.
 */
export class AuthService {
  private userRepository = new UserRepository();

  async register(userData: Partial<User>): Promise<User> {
    if (!userData.email || !userData.password) {
      throw new Error('Dados incompletos para registro.');
    }
    
    const newUser = new User();
    newUser.name = userData.name || 'Usuário';
    newUser.email = userData.email;
    newUser.password = userData.password; // Em um monólito real, haveria hash aqui
    
    return await this.userRepository.save(newUser);
  }

  async login(email: string): Promise<User | null> {
    const users = await this.userRepository.findAll();
    return users.find(u => u.email === email) || null;
  }
}
