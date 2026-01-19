import React from 'react';

/**
 * @description MFE Catalog - ProductList
 * Componente autônomo exposto via Module Federation para o Shell.
 */
const ProductList = () => {
  const products = [
    { id: 1, name: 'Arquitetura de Software Moderna', price: 89.90 },
    { id: 2, name: 'Microservices Patterns', price: 120.00 },
  ];

  return (
    <div style={{ border: '2px solid #0070f3', padding: '20px', borderRadius: '8px' }}>
      <h3>Catálogo de Produtos (MFE Independente)</h3>
      <ul>
        {products.map(p => (
          <li key={p.id}>{p.name} - R$ {p.price}</li>
        ))}
      </ul>
    </div>
  );
};

export default ProductList;
