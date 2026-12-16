# Contas inventadas, só para os testes

Estes quatro ficheiros têm o formato dos que a contabilidade do Clube gera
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
| Recebido                            | 1.750,50 |
| Pago (4 pagamentos)                 | 1.000,00 |
| Dos quais, contas de 2019           |   100,00 |
| A receber                           |   800,00 |
| A pagar                             |   150,25 |
| Apoio de antes, para despesa do ano |   120,00 |
| Apoio do ano, para depois           |   300,00 |
| Juros                               |    20,00 |
| Rendimentos                         | 2.390,50 |
| Gastos                              | 1.050,25 |
| Resultado                           | 1.340,25 |
| Dinheiro a 1 de janeiro             | 3.000,00 |
| Dinheiro no fim                     | 3.760,50 |
| O que tem                           | 4.560,50 |
| O que deve                          |   650,25 |
| Fundos                              | 3.910,25 |
| Fundos a 1 de janeiro               | 2.580,00 |
| Acerto                              |   -10,00 |
