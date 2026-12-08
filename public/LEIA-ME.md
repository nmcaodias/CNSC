# public/

Tudo o que estiver nesta pasta é servido tal e qual, a partir da raiz do
site: `public/logo.svg` fica em `https://.../logo.svg`.

É aqui que vão os ficheiros que o site não precisa de processar — os PDF dos
documentos e, se quiser, o logótipo.

(As fotografias são à parte: vão para `src/fotos/` e declaram-se em
`src/content/fotos.ts`, porque passam pelo otimizador de imagens.)

## O logótipo

`logo.png` é o emblema do clube, 512 px de lado e com fundo transparente.
É o que aparece no cabeçalho e no rodapé, por estar indicado em
`logoFicheiro`, no início de `src/content/clube.ts`.

Para o trocar: substitua o ficheiro, ou guarde outro aqui e escreva o nome
nessa linha. Se o caminho estiver errado, o site volta ao emblema desenhado
em SVG em vez de mostrar uma imagem partida.

O ícone do separador do browser é outro ficheiro, e não está aqui:
`src/app/icon.png`. Se mudar o logótipo, mude também esse.
