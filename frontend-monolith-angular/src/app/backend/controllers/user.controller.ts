import { AuthService } from '../services/auth.service';

/**
 * @description Controller de Usuários
 * Ponto de entrada que integra a lógica de negócio com as requisições (simuladas no monólito).
 */
export class UserController {
  private authService = new AuthService();

  async handleLogin(req: any, res: any) {
    try {
      const { email } = req.body;
      const user = await this.authService.login(email);
      if (user) {
        return res.status(200).json(user);
      }
      return res.status(401).json({ message: 'Credenciais inválidas' });
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  }
}
