import React from 'react';
import { tokens } from '../tokens';

interface ButtonProps {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
  onClick?: () => void;
}

/**
 * @description Componente de Botão Atômico
 * Exemplo de componente governado e reutilizável entre múltiplas apps.
 */
export const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, onClick }) => {
  const style: React.CSSProperties = {
    backgroundColor: variant === 'primary' ? tokens.colors.primary : tokens.colors.secondary,
    color: variant === 'primary' ? '#000' : '#FFF',
    padding: `${tokens.spacing.sm} ${tokens.spacing.md}`,
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontFamily: tokens.typography.family,
    fontWeight: 'bold',
    fontSize: tokens.typography.sizes.base
  };

  return (
    <button style={style} onClick={onClick}>
      {children}
    </button>
  );
};
