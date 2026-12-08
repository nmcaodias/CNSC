# public/documentos/

Os PDF do clube — relatórios de atividades e contas, estatutos, regulamento
interno — ficam aqui.

## Como publicar um documento

1. Guarde o PDF nesta pasta. Nos relatórios, dentro da pasta do ano:
   `public/documentos/2026/relatorio-janeiro.pdf`. Use nomes sem espaços nem
   acentos.
2. Abra `src/content/documentos.ts` e acrescente uma entrada à lista
   `relatorios`:

   ```ts
   {
     titulo: "Relatório e contas de 2025",
     ano: 2025,
     data: "2026-03-31",
     ficheiro: "/documentos/2025/relatorio-e-contas-2025.pdf",
     descricao: "Aprovado em Assembleia Geral de 31 de março de 2026.",
   },
   ```

   O `ficheiro` é o caminho a partir daqui, com `/documentos/` à frente e sem
   a palavra `public`.

A página `/relatorios-e-contas` agrupa-os por ano sozinha, do mais recente
para o mais antigo. Os estatutos e o regulamento interno estão na lista
`documentosInstitucionais`, no mesmo ficheiro: basta acrescentar-lhes o
`ficheiro` para deixarem de aparecer como "por publicar".
