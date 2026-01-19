import React from 'react';
import { Button } from '@monorepo/ui-design-system';
import { User } from '@monorepo/shared-domain';
import { formatDate } from '@monorepo/shared-utils';

/**
 * @description Aplicação Principal (Frontend)
 * Demonstra o consumo de pacotes compartilhados e separação de responsabilidades.
 */
const App: React.FC = () => {
  const mockUser: User = {
    id: '1',
    name: 'Estudante USP',
    email: 'usp@posgraduacao.br',
    role: 'ADMIN',
    createdAt: new Date()
  };

  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h1>Plataforma Monorepo Modernizada</h1>
      <p>Bem-vindo, {mockUser.name}</p>
      <p>Acesso em: {formatDate(mockUser.createdAt)}</p>
      
      <div style={{ marginTop: '20px' }}>
        <Button onClick={() => alert('Ação via Monorepo!')}>
          Executar Ação
        </Button>
      </div>
    </div>
  );
};

export default App;
