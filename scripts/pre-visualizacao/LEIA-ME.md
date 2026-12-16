# Pré-visualização estática

Gera uma cópia navegável do site (HTML, CSS, imagens e tipos de letra, sem
servidor) a partir do site a correr localmente. Serve para mostrar o estado
atual a quem não o pode correr — por exemplo, publicada como página privada.

```bash
npm run build
```

```bash
PORT=3100 npm start
```

```bash
node scripts/pre-visualizacao/gerar.js /caminho/de/saida "$(git rev-parse --short HEAD)"
```

Precisa do Playwright com o Chromium instalado; não é uma dependência do
site. `PV_ORIGEM` muda o endereço de onde lê (por omissão,
`http://localhost:3100`).

O painel das contas em pormenor (Portal da transparência) funciona na cópia:
`painel.tsx` é empacotado pelo `gerar.js` com o Vite e monta o componente
verdadeiro, com os dados que a página recebeu. Dá para trocar de bote, de
ano, rodar os modelos e filtrar o livro.

O que a cópia não faz: enviar o pedido de adesão, filtrar a galeria, abrir o
visor de fotografias e mostrar o mapa. Cada página do site fica em
`paginas/<rota>.html` e `index.html` troca-as conforme o `#` do endereço.
