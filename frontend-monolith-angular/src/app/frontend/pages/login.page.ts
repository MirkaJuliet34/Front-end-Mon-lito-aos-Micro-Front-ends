import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedButtonComponent } from '../../design-ui/shared-ui/components/button.component';
import { UserController } from '../../backend/controllers/user.controller';

/**
 * @description Página de Login
 * Exemplo clássico de acoplamento: a página importa diretamente o Controller do Backend
 * e componentes da camada de Design UI.
 */
@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [CommonModule, FormsModule, SharedButtonComponent],
  template: `
    <div class="login-container">
      <h1>Acesso ao Sistema Monolítico</h1>
      <form (submit)="onSubmit($event)">
        <input type="email" [(ngModel)]="email" name="email" placeholder="E-mail" required>
        <app-shared-button type="submit">Entrar</app-shared-button>
      </form>
      <p *ngIf="message">{{ message }}</p>
    </div>
  `,
  styles: [`
    .login-container {
      max-width: 400px;
      margin: 100px auto;
      padding: 20px;
      border: 1px solid #ccc;
      border-radius: 8px;
      text-align: center;
    }
    input {
      display: block;
      width: 100%;
      margin-bottom: 15px;
      padding: 10px;
    }
  `]
})
export class LoginPageComponent {
  email: string = '';
  message: string = '';
  private userController = new UserController();

  async onSubmit(event: Event) {
    event.preventDefault();
    // Chamada direta ao controller (simulando integração monolítica sem rede)
    const response = await this.userController.handleLogin({ body: { email: this.email } }, {
      status: (code: number) => ({
        json: (data: any) => ({ code, data })
      })
    });

    if (response.code === 200) {
      this.message = `Bem-vindo, ${response.data.name}!`;
    } else {
      this.message = 'Erro na autenticação.';
    }
  }
}
