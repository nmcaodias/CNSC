# Contas inventadas, só para os testes

Estes ficheiros têm o formato dos que a contabilidade do Clube gera
(ponto e vírgula, decimais com ponto), mas os números, os nomes e o ano são
inventados. Não são as contas do Clube: essas nunca entram no repositório,
que é público. Chegam ao site pela pasta do Drive (`DRIVE_PASTA_CONTAS`).

Servem os testes (`tests/contas-em-pormenor.test.ts`,
`tests/botes-e-casa.test.ts` e `tests/painel-em-pormenor.test.tsx`) e deixam ver os
painéis no computador:

```
CONTAS_PASTA_LOCAL=tests/dados/contas npm run dev
```

As contas à mão, para conferir os testes:

| Conta                               |    Valor |
| ----------------------------------- | -------: |
| Recebido                            | 1.810,50 |
| Pago (5 pagamentos)                 | 1.060,00 |
| Dos quais, contas de 2019           |   100,00 |
| A receber                           |   850,00 |
| A pagar                             |   150,25 |
| Apoio de antes, para despesa do ano |   120,00 |
| Apoio do ano, para depois           |   300,00 |
| Juros                               |    20,00 |
| Rendimentos                         | 2.500,50 |
| Gastos                              | 1.110,25 |
| Resultado                           | 1.390,25 |
| Dinheiro a 1 de janeiro             | 3.000,00 |
| Dinheiro no fim                     | 3.760,50 |
| Total do ativo                      | 4.610,50 |
| Total do passivo                    |   650,25 |
| Fundos patrimoniais                 | 3.960,25 |
| Fundos a 1 de janeiro               | 2.580,00 |
| Ajustamento de saldos iniciais      |   -10,00 |

O mesmo resultado pelas linhas do modelo (por naturezas):

| Linha                                                     |    Valor |
| --------------------------------------------------------- | -------: |
| Vendas e serviços prestados (500+250,50)                  |   750,50 |
| Subsídios, doações e legados (1.000+800+50+120-300)       | 1.670,00 |
| Custo das mercadorias vendidas e das matérias consumidas  |  -300,00 |
| Fornecimentos e serviços externos: conservação dos botes  |  -460,00 |
| Fornecimentos e serviços externos: restantes              |  -150,25 |
| Outros rendimentos (indemnização de seguro)               |    60,00 |
| Outros gastos (filiações e licenças)                      |  -200,00 |
| Resultado antes de depreciações, financiamento e impostos | 1.370,25 |
| Juros e rendimentos similares obtidos                     |    20,00 |
| Resultado líquido do período                              | 1.390,25 |

O mesmo resultado em dois andares, a atividade corrente e os botes:

| Conta                                            |    Valor |
| ------------------------------------------------ | -------: |
| Conservação dos botes (2 obras de 2020)          |   460,00 |
| Subsídio do ano                                  |   250,00 |
| Indemnização de seguro                           |    60,00 |
| Donativos, prometidos e por receber              |    50,00 |
| Autofinanciamento do Clube                       |   100,00 |
| Rendimentos da atividade corrente (2.500,50-360) | 2.140,50 |
| Gastos da atividade corrente (1.110,25-460)      |   650,25 |
| Resultado da atividade corrente                  | 1.490,25 |
| Resultado líquido (1.490,25-100)                 | 1.390,25 |

Os indicadores:

| Indicador                                      | Valor |
| ---------------------------------------------- | ----: |
| Financiamento externo da conservação (360/460) |  78 % |
| Autonomia financeira (3.960,25/4.610,50)       |  86 % |
| Liquidez imediata (3.760,50/150,25)            | 25,03 |
| Peso dos subsídios e doações (1.670/2.500,50)  |  67 % |

As ligações aos PDF do livro são inventadas (`exemplo-...`) e não abrem
nada. Quatro dos cinco pagamentos têm pelo menos uma: três o documento e
um só o talão.

As obras de 2021 que vêm no ficheiro das obras são plano: não contam em 2020.

O painel dos botes, com `botes.csv`, `casa-dos-botes-2021.csv` e
`atividades-2021.csv` (duas embarcações e um cafre, todos inventados):

| Conta                                                   |  Valor |
| ------------------------------------------------------- | -----: |
| Bote A, investimento de 2020 (400+60)                   | 460,00 |
| Bote A, meios próprios (460-250-60-50)                  | 100,00 |
| Bote B, previsto para 2021 (300+200)                    | 500,00 |
| Bote B, apoio já recebido, conta inteiro                | 200,00 |
| Bote B, apoio por decidir, por estimativa (máximo 150)  | 120,00 |
| Bote B, meios próprios por estimativa (500-320)         | 180,00 |
| Cafre, previsto para 2021 (duas linhas em espécie fora) |  90,00 |
| Previsto na frota (500+90)                              | 590,00 |
| Casa dos Botes, valor conhecido (uma frente de três)    | 400,00 |
| Casa dos Botes, do apoio (o que tem por aplicar)        | 300,00 |
| Casa dos Botes, meios próprios por estimativa (400-300) | 100,00 |

Das duas obras de 2020, a do casco não tem documento no livro («Documento
em falta») e a do sinistro tem («Fatura no arquivo»).
