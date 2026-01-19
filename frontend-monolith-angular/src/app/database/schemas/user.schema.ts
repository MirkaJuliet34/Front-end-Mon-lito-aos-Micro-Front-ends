import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

/**
 * @description Entidade de Usuário - Acoplamento direto entre Banco e Aplicação
 * No modelo monolítico, a definição do esquema reside no mesmo projeto que a UI.
 */
@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 255 })
  name!: string;

  @Column({ type: 'varchar', length: 100, unique: true })
  email!: string;

  @Column({ type: 'varchar', length: 255 })
  password!: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt!: Date;
}
