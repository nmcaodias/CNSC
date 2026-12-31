# Publicar relatórios, notícias, contas e fotografias pelo Google Drive

O site lê três pastas e uma folha de cálculo do Google Drive do clube. O que se põe nelas aparece
no site **sozinho, numa hora no máximo**, sem ser preciso publicar o site de
novo.

Estão todas na pasta **CNSC → CNSC - Site** do Drive do clube. Não as tire
de lá nem lhes mude a partilha («Qualquer pessoa com o link»: Leitor), ou o
site deixa de as ver.

- **Relatórios e contas** — PDFs, arrumados por ano. No site, abrem no
  Google Drive só para ver.
- **Notícias** — cada Documento Google é uma notícia.
- **Contas em pormenor** — cinco ficheiros por ano, gerados pela
  contabilidade do clube: o investimento nos botes, o resultado, o balanço,
  a caixa, os apoios e o livro de despesas do Portal da transparência.
- **Contas do clube** — uma folha de cálculo com as receitas e as despesas
  de cada ano. No Portal da transparência viram totais e gráficos.
- **Galeria** — fotografias, numa subpasta por ano. Aparecem na galeria do
  site.

Quer que apareça já? Depois de publicar, carregue no **↻** pequeno no fundo
de qualquer página do site, à direita de "Associação sem fins lucrativos".
O site volta a ler o Drive logo e a página onde está recarrega-se com o que
mudou. (Também serve abrir
`https://clubenauticosantacruz.pt/api/drive/atualizar`.)

O site só volta a ler o Drive sozinho de hora a hora porque, no Netlify,
cada leitura gasta créditos do plano gratuito.

---

## Para quem publica

### Publicar um relatório

1. Abra a pasta **Relatórios e contas** no Drive do clube.
2. Entre na pasta do ano (`2025`, `2026`…). Se ainda não existir, crie-a:
   o nome tem de ser só o ano, com 4 algarismos.
3. Arraste o PDF para lá.

Pronto. O **nome do ficheiro** é o título que aparece no site (sem o
`.pdf`), por isso dê-lhe um nome legível: `Relatório de atividades 2025.pdf`,
não `rel_ativ_v3_final.pdf`.

- **Uma linha de explicação por baixo do título** (por exemplo "Aprovado em
  Assembleia Geral de 28 de março de 2026"): no Drive, botão direito no
  ficheiro → _Informações do ficheiro_ → _Detalhes_ → _Descrição_.
- **Ordem dentro do ano:** é a dos nomes. Para mandar noutra, comece os
  nomes por `1 `, `2 `… — o número não aparece no site.
- **Estatutos e Regulamento interno** vão na raiz da pasta, fora dos anos,
  com esses nomes exatos (`Estatutos.pdf`, `Regulamento interno.pdf`). Outro
  documento que ponha na raiz aparece ao lado deles, em "As regras do
  clube".
- **Tirar do site:** apague o ficheiro ou mova-o para fora da pasta.

### Publicar uma notícia

1. Abra a pasta **Notícias** no Drive do clube.
2. _Novo_ → _Documentos Google_.
3. Escreva:
   - **Nome do documento** (em cima, à esquerda) → é o título da notícia.
   - **Uma fotografia no topo**, antes do texto → é a fotografia de capa.
     (_Inserir_ → _Imagem_.)
   - **Primeiro parágrafo** → é o resumo que aparece nas listas e na página
     inicial. Uma ou duas frases.
   - **O resto** → o texto da notícia. Pode usar negrito, itálico,
     ligações, listas, títulos (_Título 2_) e mais fotografias pelo meio.

**Cada notícia deve ter uma fotografia de capa** que tenha a ver com ela:
aparece em grande no topo da notícia, com o título por cima, e nas listas.
Há duas maneiras de a pôr:

- **Uma fotografia no topo do documento**, como acima. Atenção: o Google
  Docs reduz as imagens, por isso em ecrãs grandes pode ficar menos nítida.
- **Uma fotografia na pasta Notícias com o mesmo nome do documento**, por
  exemplo `Regata JBM.jpg` ao lado do documento `Regata JBM`. Fica com a
  qualidade original e tem prioridade sobre a do documento. Escreva-lhe uma
  descrição (botão direito → _Informações do ficheiro_ → _Descrição_): é o
  texto para quem não vê a imagem. JPG, PNG ou WebP.

Se mudar o título da notícia, mude também o nome da fotografia.

Opcionalmente, nas primeiras linhas do documento (não aparecem no site):

```
Data: 20/09/2026
Categoria: Competição
Autor: Direção do CNSC
Legenda: Na baía de Santa Cruz. Fotografia: Paul Foster.
Descrição: Botes baleeiros a remos na baía de Santa Cruz.
```

- Sem `Data:`, conta o dia em que o documento foi criado.
- Sem `Categoria:`, fica "Clube". As habituais são Competição, Clube,
  Formação e Comunidade.
- `Por:` serve tanto como `Autor:`.
- `Legenda:` é o que se lê por baixo da fotografia de capa.
- `Descrição:` diz o que a capa mostra, para quem não a vê. Se a
  fotografia da pasta tiver descrição no Drive, vale essa.

**Mais coisas que o site percebe no texto:**

- **Citação:** um parágrafo só entre aspas, `«…»`. Para dizer de quem é,
  escreva no parágrafo a seguir `— Fulano`, ou ponha-o entre parênteses
  depois das aspas: `«…» (Fulano)`.
- **Tabela** (_Inserir_ → _Tabela_): a primeira linha é o cabeçalho. Para
  lhe dar um título, junte as células da primeira linha (selecione-as →
  botão direito → _Unir células_) e escreva lá o título. Um parágrafo logo
  a seguir à tabela começado por `Nota:` aparece por baixo dela, em letra
  pequena (para a fonte, por exemplo).
- **Fotografias com legenda:** ponha-as numa tabela, uma fotografia por
  célula, com a legenda por baixo, na mesma célula. Uma tabela com várias
  fotografias vira uma galeria; com uma só, a fotografia aparece em grande
  com a legenda. O texto alternativo de cada fotografia (botão direito →
  _Texto alternativo_) é o que se lê a quem não a vê; sem ele, serve a
  legenda.
- **Notas para quem escreve:** um parágrafo todo entre parênteses retos,
  `[assim]`, não aparece no site.

**Rascunhos.** Um documento cujo nome comece por `Rascunho` não aparece no
site. Também pode escrever numa subpasta (por exemplo `Rascunhos`, dentro de
`Notícias`): o site só lê os documentos que estão diretamente na pasta.
Para publicar, tire o `Rascunho` do nome ou mova o documento para fora da
subpasta.

**Corrigir:** basta editar o documento. **Tirar do site:** apague-o, ou
mova-o para a subpasta de rascunhos.

> O endereço da notícia no site vem do título. Se mudar o título depois de
> publicada, o endereço muda e as ligações antigas deixam de funcionar.

Tudo o que é aspeto (tipo de letra, cores, tamanhos) é ignorado: a notícia
fica sempre com o aspeto do site, escreva-se o documento como se escrever.

---

### Lançar as contas

As contas vivem na folha de cálculo **Contas do clube**. O site lê a
**primeira folha** (o primeiro separador) e desenha os totais e os gráficos
do Portal da transparência.

Uma linha por categoria, com estas colunas (a ordem não importa, e as
colunas a mais são ignoradas):

| Ano  | Tipo    | Categoria       | Valor   | Estado     |
| ---- | ------- | --------------- | ------- | ---------- |
| 2026 | Receita | Quotas          | 400,00  | Provisório |
| 2026 | Despesa | Obras nos botes | 4060,00 | Provisório |

- **Tipo:** `Receita` ou `Despesa`.
- **Valor:** em euros, sempre positivo. Pode levar `€` e casas decimais.
- **Estado:** `Aprovado` quando as contas do ano forem aprovadas em
  Assembleia Geral, `Provisório` enquanto não forem, `Orçamento` para o que
  se prevê. Use o mesmo em todas as linhas do ano: o site avisa o visitante
  de qual é.
- Categorias com o mesmo nome no mesmo ano somam-se. Mais de sete
  categorias juntam-se num "Outras" no gráfico (a tabela mostra todas).
- Uma categoria com "apoio", "Município", "Junta", "DRAC"… no nome conta
  para o total de **apoios públicos**.
- **Nota** (coluna opcional): uma frase que aparece junto das contas desse
  ano, por exemplo o que falta receber ou pagar. Pode ir numa linha só com
  o ano e a nota, sem tipo nem valor.

As contas de 2026 foram lançadas a partir da reconciliação bancária do
Tesoureiro (de 1 de janeiro a 14 de dezembro), somadas por rubrica. Quando
as contas forem aprovadas em Assembleia Geral, acerte os valores e mude o
estado para `Aprovado`. Os anos anteriores entram quando houver contas
fechadas.

Uma linha que o site não perceba (sem ano, com tipo errado, valor com
letras) é ignorada, e as outras continuam a aparecer.

Nunca ponha na folha dados pessoais (nomes de sócios, NIF, IBAN): é pública
para quem tiver o link.

### Publicar as contas em pormenor

Além dos totais da folha, o Portal mostra as contas de um ano em pormenor:
a conservação dos botes e o resultado da atividade corrente, a
demonstração dos resultados e o balanço com os indicadores, o que falta
receber e pagar, os recebimentos e pagamentos, para que
serviu o dinheiro, os apoios públicos um a um, os botes, o cafre e a Casa
dos Botes com os modelos desenhados, e o livro de despesas, pagamento a
pagamento. São cinco peças por ano, na pasta **Contas em pormenor
(pública, sem nomes)** do Drive.

**A forma recomendada é uma Folha de cálculo Google por peça**, com o nome
da tabela abaixo sem o `.csv` (`livro-2026`, `obras-botes-2026`, …).
Edita-se no Drive, no computador ou no telemóvel, e o site lê-a como está:
uma alteração aparece no site em menos de uma hora (ou logo, abrindo
`/api/drive/atualizar`). Os valores podem escrever-se à portuguesa
(`1 234,50`) e as datas com barras (`10/03/2020`). Para começar um ano
novo, faça uma cópia das folhas do ano anterior, mude o ano no nome e
apague as linhas.

Continuam a servir ficheiros CSV com estes nomes, separados por ponto e
vírgula. Se houver folha e CSV para a mesma peça, vale a folha: pode
apagar os CSV antigos quando quiser.

| Ficheiro                     | O que tem                                         |
| ---------------------------- | ------------------------------------------------- |
| `livro-2026.csv`             | Uma linha por recebimento ou pagamento do ano     |
| `por-pagar-receber-2026.csv` | O que é do ano e ainda não foi recebido nem pago  |
| `apoios-2026.csv`            | Os apoios públicos, um por linha                  |
| `posicao-caixa-2026.csv`     | As contas de dinheiro: a 1 de janeiro e no fim    |
| `obras-botes-2026.csv`       | As obras dos botes, uma por linha, e quem as paga |

A página abre pelo que se gastou na conservação dos botes e por quem a
financiou: os subsídios (a coluna `botes_do_ano` do ficheiro dos apoios),
o seguro (as obras com `Seguro` na coluna `apoio`) e os donativos (os
valores a receber com `donativos-botes` na coluna `para`, mais as receitas
do livro numa rubrica começada por «Donativos»). O que sobra é
autofinanciamento do clube. O ficheiro das obras pode trazer o plano dos
anos seguintes: só contam as linhas com o ano do ficheiro na coluna `ano`.

Os termos e as linhas são os do modelo de contas das entidades do setor não
lucrativo (Portaria n.º 220/2015). Para isso, o site conta com estas
colunas:

- Em `por-pagar-receber`: `conta`, a linha do balanço («Créditos a
  receber», «Associados e doadores», «Fornecedores», «Estado e outros entes
  públicos», «Outros passivos correntes»); `rotulo`, o texto curto que
  aparece nessa linha (sem ele, aparece o nome de quem); e `dr`, a linha da
  demonstração dos resultados (`subsidios`, `cmvmc` ou `outros-gastos`; o
  resto conta como vendas ou como fornecimentos e serviços externos). Uma
  linha sem `conta` recusa o ano: o valor entrava no total do balanço sem
  aparecer em linha nenhuma.
- No `livro`, a linha da demonstração dos resultados decide-se pela
  `rubrica` das receitas (as começadas por «Apoios» ou «Donativos» são
  subsídios e doações; as começadas por «Indemniza» são outros rendimentos)
  e pela `finalidade` das despesas («Comida e bebida para vender na festa»
  é custo das mercadorias; «Filiações, inscrições e licenças desportivas» e
  «Licenças, taxas e policiamento de eventos» são outros gastos). As vendas
  e os fornecimentos saem por diferença. Se a contabilidade mudar estes
  nomes, têm de mudar também em `src/lib/apuramento.ts`.
- No `livro`, `natureza` diz quem está na coluna `quem` («Pessoa
  singular», «Empresa», «Entidade pública», «Numerário»). A demonstração
  dos resultados abre-se em três níveis (linha, parcela, movimento) e
  mostra os recebimentos com o rótulo que o livro traz: as quotas chegam
  como «Sócio» e as licenças como «Pescador». Se um recebimento de pessoa
  singular trouxer outro texto em `quem`, o site trata-o como um nome:
  mostra só o total da parcela e não lista os movimentos.
- Em `por-pagar-receber`, `bote` (facultativa) diz a que bote se destina
  um donativo por receber.
- Em `obras-botes`: `bote` (o nome do bote, ou «Frota» para o material
  comum), `ano`, `obra`, `tipo`, `quem`, `valor`, `pago`, `por_pagar`,
  `apoio`, `apoio_valor`, `movimentos` (os `id` do livro que pagaram a
  obra, separados por espaço), `zona`, `nota` e `apoio_estimado`. A
  `zona` é a parte do modelo que a obra realça: `casco`, `borda`,
  `quilha`, `cavernas`, `popa`, `proa`, `vela` ou `mastro`. Nas linhas do
  ano seguinte, `apoio_valor` é o máximo do apoio e `apoio_estimado` o que
  se conta receber; um apoio que já esteja recebido no ficheiro dos apoios
  conta inteiro. Uma linha de valor zero aparece como «em espécie», sem
  valor. Tudo o que estiver em `quem` e em `nota` fica público.
- No `livro`, `pdf` e `pdf_talao`: as ligações aos comprovativos no
  arquivo do clube, no Drive. `pdf` traz uma ligação por documento, pela
  ordem das referências da coluna `documento` (separadas por « + »), com
  as ligações separadas por um espaço; `pdf_talao` traz a do talão de
  pagamento. No livro de despesas do site, cada referência abre o seu PDF
  noutro separador, mas só se o PDF estiver na pasta pública **Documentos
  do livro de despesas** (ver abaixo); as outras referências ficam em
  texto, e os talões de pagamento nunca aparecem. O site não guarda nem
  copia os PDF. Uma ligação que não seja do Google Drive recusa o ano. As duas colunas são
  facultativas: sem elas, o livro aparece sem ligações.

- Os ficheiros são separados por ponto e vírgula, com os decimais por
  ponto. Não os abra no Excel para os gravar por cima: troca os decimais.
- Para atualizar, substitua os cinco ficheiros pelos novos, com o mesmo
  nome. Se ficarem dois com o mesmo nome, vale o mais recente.
- O ano aparece quando lá estão os **cinco** ficheiros e todas as linhas
  se percebem. Se faltar um ficheiro ou uma linha tiver um valor mal
  escrito, o site não mostra esse ano em pormenor (o motivo fica no registo
  do servidor): contas incompletas enganam mais do que contas por publicar.
- O **estado** do ano (`Provisório` ou `Aprovado`) é o da folha **Contas do
  clube**. Um ano que não esteja na folha aparece como provisório.
- Um ano com contas em pormenor deixa de mostrar os totais da folha: são
  duas contas diferentes (a folha só tem o que entrou e saiu) e lado a lado
  pareceriam um erro. Os outros anos da folha continuam a aparecer.
- Os outros ficheiros que estiverem na pasta são ignorados.

As contas do ano mostram-se nos três mapas do regime de caixa (anexo 17 da
Portaria n.º 220/2015). Dois ficheiros facultativos completam-nos:

- Em `posicao-caixa-2026.csv`, a coluna facultativa `juros_anteriores`
  regista juros de anos já fechados. As contas aprovadas não se reabrem:
  contam no ano em que se registam, em linha própria.
- `patrimonio-2026.csv`, com `bem`, `entrada`, `valor` e `nota`: os bens que
  não são botes (os botes vêm de `botes.csv`). Sem valor, o bem aparece como
  «valor por definir», e enquanto
  nenhum tiver valor mostram-se só os nomes.
- `notas-2026.csv`, com `titulo` e `texto`: as notas às contas. Publicam-se
  tal como estão, por isso não levam nomes de pessoas.

O painel **Os botes, o cafre e a Casa dos Botes** precisa de mais três
ficheiros na mesma pasta. São facultativos: sem eles, o ano aparece na
mesma, sem esse painel. Mas se lá estiverem e uma linha não se perceber, o
ano é recusado, como nos outros.

| Ficheiro                  | O que tem                                             |
| ------------------------- | ----------------------------------------------------- |
| `botes.csv`               | As embarcações: `bote`, `registo`, `classificado`,    |
|                           | `vela` e `tipo` (`bote` ou `cafre`)                   |
| `casa-dos-botes-2027.csv` | A obra da Casa, frente a frente: `trabalho`, `zona`,  |
|                           | `valor`, `estado`, `nota` e, se quiser, `apoio`       |
| `atividades-2027.csv`     | O calendário: `quando`, `atividade`, `onde`, `estado` |

- Os dois ficheiros com ano são os do **ano seguinte** ao das contas: os de
  2027 aparecem nas contas de 2026, na escolha «Investimento para 2027»,
  ao lado das linhas de 2027 do ficheiro das obras.
- Em `botes.csv`, `classificado` leva `sim` ou `nao` e `vela` é o emblema
  do pano: `cruz`, `aguia`, `ancora`, `rosa-dos-ventos` ou `municipio` (o
  logótipo do Município, que o site já tem). O cafre pinta-se como os
  botes.
- Na Casa, a `zona` é `paredes`, `janelas`, `interior`, `teto` ou
  `porta`. Uma frente de valor zero aparece como «por orçamentar». O apoio
  que paga a obra é o da coluna `apoio`; sem ela, é o apoio já recebido e
  por aplicar que fale da Casa dos Botes no nome ou na nota.
- No calendário, `onde` leva `botes`, `cafre` ou `casa`.
- Neste painel não se fala do que está pago ou por pagar. Cada obra do ano
  diz «Fatura no arquivo» (todos os pagamentos ligados em `movimentos`
  estão documentados no livro), «Fatura de dezembro» (tem `por_pagar` e
  nada pago) ou «Documento em falta».
- Os desenhos são modelos esquemáticos, feitos pelo código em
  `src/lib/modelo-do-bote.ts`: não são fotografias nem ficheiros do Drive.

#### Os comprovativos ligam-se sozinhos

No livro, a coluna `documento` leva os documentos de cada linha
(`FT A01/1234 + NC B02/555 + RC 2020.001.777`) e a coluna `pdf` as
ligações aos PDFs, pela mesma ordem. Não é preciso copiar ligações à mão:

1. Guarde o PDF na pasta **Faturas e recibos** com o número do documento
   no nome, `/` trocado por `-` (`2020-03-01_FT_Fornecedor_A01-1234_material_100,00.pdf`).
   Os talões de pagamento vão para **Comprovativos de pagamento**, com a
   data no início e o valor no fim (`2020-03-10_PG_Fornecedor_..._80,00.pdf`).
2. Escreva o número na coluna `documento` da linha do livro.

O script `scripts/drive/ligar-comprovativos.gs` corre de hora a hora na
conta do clube e preenche `pdf` e `pdf_talao`. Quando encontra todos os
documentos de uma linha «Documento em falta», passa-a a «Documentado».
Só escreve em células vazias e, se houver dois ficheiros possíveis, não
escolhe: fica para ligar à mão. Documentos sem número (`OU`) ligam-se à mão.

#### As faturas que o público pode abrir

A pasta **Documentos do livro de despesas**, em **CNSC - Site**, está
partilhada como «Qualquer pessoa com o link: Leitor». O site só abre os
documentos que lá estão:

- **Vão para lá** as faturas e os recibos de empresas e entidades. O
  mais simples é o dono **movê-los** de **Faturas e recibos**: um ficheiro
  movido guarda a sua ligação, e o livro continua a apontar para ele. Se
  os quiser ver também na pasta antiga, deixa lá um atalho (_Organizar_ ›
  _Adicionar atalho_). Pode arrumá-los em subpastas (por ano, por
  exemplo).
- **Copiá-los** dá ficheiros novos, com ligações novas. Quando o livro é
  uma Folha de cálculo Google (`livro-AAAA`), o script troca na hora
  seguinte a ligação do original pela da cópia com o mesmo nome. Num
  livro em CSV ninguém a troca: a cópia só abre depois de mudar a
  ligação no livro.
- **Não vão** os documentos de pagamentos a pessoas singulares (trazem
  nome e NIF) nem os talões do banco (podem trazer o IBAN). Mesmo que lá
  caiam por engano, o site não os mostra nas linhas de pessoas singulares,
  e os talões nunca.

Instala-se uma vez, por quem é dono das pastas: em
[script.google.com](https://script.google.com), _Novo projeto_, colar o
ficheiro, escolher a função `instalar` e _Executar_, e autorizar. A função
`ligarAgora` corre uma vez, para ver logo o resultado.

O livro é público e traz o nome de quem recebeu do clube, mas nunca NIF,
IBAN nem morada. O site recusa o ano inteiro se um ficheiro trouxer uma
coluna com um desses nomes ou um IBAN em qualquer célula. Mesmo assim,
confirme antes de pôr os ficheiros na pasta: o que lá estiver fica público.

### Pôr fotografias na galeria

1. Abra a pasta **Galeria**. Lá dentro há uma subpasta por ano, com o ano
   à cabeça do nome: `2027`, ou `2027 Regata JBM` se quiser separar por
   acontecimento. Se o ano ainda não tiver pasta, crie-a.
2. Arraste as fotografias para a subpasta certa. Numa hora, no máximo (ou
   logo, com o endereço de atualizar), aparecem na galeria, no ano dessa pasta, antes das que já lá estavam.
3. **Escreva uma descrição em cada fotografia** (botão direito →
   _Informações do ficheiro_ → _Descrição_): uma frase sobre o que se vê,
   como "Companha feminina a remar dentro do porto". É o que lê quem não
   vê a imagem, e é também daí que o site tira o **tema** do filtro:

   | Se a descrição falar de…                    | Tema               |
   | ------------------------------------------- | ------------------ |
   | escola, canoa, canoagem, formação           | Escola e canoagem  |
   | festa, público, concerto, grelha, mergulho  | Festa e público    |
   | lancha, Açoreana, passeio, passageiros      | Lanchas e passeios |
   | remo, remar, remadores, companha, pagaia    | A remos            |
   | cais, rampa, em terra, preparar, arrumar    | No cais            |
   | vela, velas, regata, pano                   | À vela             |
   | vila, costa, porto, molhe, montanha, igreja | A vila e a costa   |

   Vale a primeira linha da tabela que encaixar. O nome da subpasta também
   conta: numa pasta `2027 Escola de vela`, tudo cai em Escola e canoagem.
   Uma fotografia sem tema reconhecido aparece só com o tema "Todos".

- **Formatos:** JPG, PNG ou WebP. As fotografias HEIC do iPhone não
  aparecem: no iPhone, _Definições_ → _Câmara_ → _Formatos_ → **Mais
  compatível**, ou converta-as antes.
- Fotografias soltas na pasta Galeria, ou numa subpasta sem ano no nome,
  ficam em **Sem data**.
- Para tirar uma fotografia do site, apague-a ou tire-a da pasta.
- Ponha só fotografias que o clube possa mostrar. Se aparecerem crianças de
  perto, que haja autorização dos pais.

## Preparar, uma vez só

Faz-se com a **conta Google do clube**, para as pastas não dependerem de
uma pessoa.

### 1. As pastas

1. No Drive do clube, crie as pastas **Relatórios e contas**, **Notícias**
   e **Galeria**.
2. Em cada uma: _Partilhar_ → _Acesso geral_ → **Qualquer pessoa com o
   link** → **Leitor**.
   Os ficheiros lá dentro herdam esta partilha. É o que permite ao site
   lê-los e a quem visita abrir os PDFs — só para ver, sem editar.
3. Para quem escreve as notícias: partilhe a pasta **Notícias** com essas
   pessoas como **Editor**. O mesmo com a pasta **Galeria**, para quem põe
   fotografias.
4. Copie o **id** de cada pasta: é a parte final do endereço quando a abre,
   `https://drive.google.com/drive/folders/`**`1AbC…xyz`**.
   A pasta **Contas em pormenor** é opcional e prepara-se da mesma forma,
   só com **Leitor**: enquanto não existir, o Portal mostra os totais da
   folha.
5. Crie a folha de cálculo **Contas do clube** (fora da pasta Relatórios e
   contas, para não aparecer na lista de documentos), com a linha de
   cabeçalho `Ano, Tipo, Categoria, Valor, Estado`, e partilhe-a da mesma
   forma, como **Leitor**. O id dela está entre `/d/` e `/edit` no endereço.

Se não quiser que os PDFs se possam descarregar ou imprimir: em cada
ficheiro, _Partilhar_ → ⚙️ → desmarcar "Os leitores e comentadores podem ver
a opção para transferir, imprimir e copiar".

### 2. A chave da Google (gratuita)

1. Em <https://console.cloud.google.com>, com a conta do clube, crie um
   projeto (por exemplo "Site CNSC").
2. _APIs e serviços_ → _Biblioteca_ → **Google Drive API** → _Ativar_.
3. _APIs e serviços_ → _Credenciais_ → _Criar credenciais_ → **Chave de
   API**.
4. Na chave: _Restrições da API_ → **Restringir chave** → só **Google Drive
   API**. Em _Restrições de aplicações_, deixe **Nenhuma** (é o servidor do
   site que a usa, não o navegador).

A chave só consegue ler o que já é público por link. Mesmo assim, não a
ponha no repositório nem a mande por email: vai só para as variáveis do
alojamento.

### 3. As variáveis no alojamento

No painel do alojamento (Netlify: _Site configuration_ → _Environment
variables_), acrescente:

| Variável                 | Valor                           |
| ------------------------ | ------------------------------- |
| `GOOGLE_API_KEY`         | a chave do passo 2              |
| `DRIVE_PASTA_RELATORIOS` | id da pasta Relatórios e contas |
| `DRIVE_PASTA_NOTICIAS`   | id da pasta Notícias            |
| `DRIVE_FOLHA_CONTAS`     | id da folha Contas do clube     |
| `DRIVE_PASTA_GALERIA`    | id da pasta Galeria             |

E publique o site uma última vez. A partir daí, relatórios e notícias vão
só pelo Drive.

A pasta **Contas em pormenor (pública, sem nomes)** não precisa de variável:
o id dela está no código (`src/lib/contas-em-pormenor.ts`). Qualquer pessoa
com o link a pode abrir, por isso só leva ficheiros sem nomes de pessoas. Os
originais ficam numa pasta privada. `DRIVE_PASTA_CONTAS` só serve
para ler de outra pasta.

Enquanto estas variáveis não existirem, o site mostra as notícias de
recurso de `src/content/noticias.ts` e a página de relatórios vazia — é o
que acontece em desenvolvimento.

### Mudar as pastas para outra conta

As pastas podem começar no Drive de uma pessoa e passar mais tarde para a
conta do clube. Há duas maneiras:

- **Transferir a propriedade** (recomendado): no Drive, _Partilhar_ a pasta
  com a conta do clube como Editor e, na mesma janela, _Transferir
  propriedade_; a conta do clube aceita o pedido. As pastas ficam com o
  mesmo id e o site não dá por nada — não é preciso mudar variáveis.
- **Pastas novas** na conta do clube, com o conteúdo copiado: é preciso
  trocar `DRIVE_PASTA_RELATORIOS`, `DRIVE_PASTA_NOTICIAS` e
  `DRIVE_PASTA_GALERIA` no alojamento e
  publicar o site uma vez.

A chave da Google não depende das pastas: só deixa de servir se o projeto da
Google Cloud onde foi criada for apagado. Ao mudar tudo para o clube, vale a
pena criar lá uma chave nova e trocar `GOOGLE_API_KEY`.

---

## Para quem mantém o site

- O código está em `src/lib/drive.ts` (leitura do Drive),
  `src/lib/relatorios.ts`, `src/lib/noticias.ts`, `src/lib/galeria.ts` e
  `src/lib/google-docs.ts`
  (conversão do Documento Google em blocos).
- As páginas que usam o Drive exportam `revalidate = 3600`: são servidas da
  cache e refeitas em segundo plano, no máximo uma vez por hora. Precisam
  de um alojamento que corra Next.js no servidor (o site está no Netlify).
  Alojamento só de ficheiros estáticos não serve.
- Se o Drive falhar durante o `npm run build`, a construção não pára: as
  páginas saem vazias e corrigem-se sozinhas na leitura seguinte. Com o site
  no ar, uma falha mantém a última versão boa da página.
- O Drive exporta as imagens das notícias embutidas no HTML (base64). Não
  vão assim para a página: a notícia aponta para
  `/api/drive/imagem/<documento>/<versão>/<n.º>`, que tira a imagem do
  documento (só de documentos da pasta das notícias) e a serve com cache
  longa; a versão muda quando o documento é editado. O Next otimiza-as como
  as outras. Se o Drive exportar endereços `*.googleusercontent.com` em vez
  disso, também funcionam (autorizados em `next.config.ts`).
