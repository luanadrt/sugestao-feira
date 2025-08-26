import React, { useState } from "react";

export default function SistemaSugestaoCompra() {
  const [itens, setItens] = useState([
    { nome: "Produto A", estoque: 5, demanda: "Alta", sugestao: "Comprar urgente" },
    { nome: "Produto B", estoque: 15, demanda: "Média", sugestao: "Monitorar" },
    { nome: "Produto C", estoque: 50, demanda: "Baixa", sugestao: "Sem necessidade" },
  ]);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Sistema de Sugestão de Compra</h1>
      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", marginTop: "20px" }}>
        <thead>
          <tr>
            <th>Produto</th>
            <th>Estoque</th>
            <th>Demanda</th>
            <th>Sugestão</th>
          </tr>
        </thead>
        <tbody>
          {itens.map((item, index) => (
            <tr key={index}>
              <td>{item.nome}</td>
              <td>{item.estoque}</td>
              <td>{item.demanda}</td>
              <td>{item.sugestao}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}