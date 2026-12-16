# Contas inventadas, só para os testes

Estes cinco ficheiros têm o formato dos que a contabilidade do Clube gera
(ponto e vírgula, decimais com ponto), mas os números, os nomes e o ano são
inventados. Não são as contas do Clube: essas nunca entram no repositório,
que é público. Chegam ao site pela pasta do Drive (`DRIVE_PASTA_CONTAS`).

Servem os testes (`tests/contas-em-pormenor.test.ts`) e deixam ver os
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
| O que tem                           | 4.610,50 |
| O que deve ou tem reservado         |   650,25 |
| Fundos                              | 3.960,25 |
| Fundos a 1 de janeiro               | 2.580,00 |
| Acerto                              |   -10,00 |

O mesmo resultado em dois andares, as atividades e os botes:

| Conta                                     |    Valor |
| ----------------------------------------- | -------: |
| Investido nos botes (2 obras de 2020)     |   460,00 |
| Pago pelo apoio do ano                    |   250,00 |
| Pago pelo seguro                          |    60,00 |
| Donativos, prometidos e por receber       |    50,00 |
| Meios próprios do Clube                   |   100,00 |
| Rendimentos das atividades (2.500,50-360) | 2.140,50 |
| Gastos das atividades (1.110,25-460)      |   650,25 |
| Excedente das atividades                  | 1.490,25 |
| Resultado (1.490,25-100)                  | 1.390,25 |

A obra de 2021 que vem no ficheiro das obras é plano: não conta em 2020.
