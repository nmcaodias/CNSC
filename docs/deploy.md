# Publicar o site (deploy)

O site publica-se sozinho a partir do branch `main`, depois de passar nos
testes. Ninguém precisa de copiar ficheiros para o servidor.

```
feature/… ──pull request──▶ main ──testes ✓──▶ producao ──▶ Hostinger
```

1. O trabalho faz-se num branch próprio (`feature/nunodias`,
   `feature/rodrigoquadros`, …).
2. Abre-se um pull request para o `main`. A pipeline **Verificar** corre
   sozinha e o merge só deve ser feito com ela verde.
3. No merge, a pipeline corre outra vez no `main`. Se passar, o passo
   **Publicar** atualiza o branch `producao`.
4. O Hostinger está ligado ao branch `producao`: quando ele muda, constrói o
   site e põe a nova versão no ar.

Se os testes falharem, o `producao` não muda e o site no ar continua como
estava.

## O que a pipeline verifica

Está em `.github/workflows/pipeline.yml`. Os mesmos passos correm no
computador de quem desenvolve:

| Passo                | Comando                              | O que apanha                                               |
| -------------------- | ------------------------------------ | ---------------------------------------------------------- |
| Lint                 | `npm run lint`                       | Erros de código e de React                                 |
| Tipos                | `npm run typecheck`                  | Erros de TypeScript                                        |
| Testes               | `npm test`                           | Contas, notícias, datas, formulário de adesão (`tests/`)   |
| Construir            | `npm run build`                      | Páginas que não compilam                                   |
| Verificar as páginas | `npm run build && npm run verificar` | Cada página do mapa do site abre, redirecionamentos, a API |

Na pipeline não há variáveis do Drive: o site é construído com o conteúdo de
recurso de `src/content/`, para os testes não dependerem do Drive.

## Configurar o Hostinger (uma vez)

O site precisa de **Node.js** (as notícias, a galeria e o Portal leem o Drive
no servidor, e o pedido de adesão tem uma API). Não serve um alojamento só
de ficheiros estáticos.

No hPanel, num plano com aplicações Node.js:

1. **Sites → Adicionar site → Node.js Web App** (o nome exato pode variar)
   e escolher **importar do GitHub**.
2. Autorizar o Hostinger no GitHub e escolher o repositório
   `nmcaodias/CNSC`, branch **`producao`** (não o `main`).
3. Definições de construção:
   - Versão do Node.js: **22**
   - Comando de instalação: `npm ci`
   - Comando de construção: `npm run build`
   - Comando de arranque: `npm start`
4. **Variáveis de ambiente** da aplicação (os valores estão no `.env.local`
   de quem desenvolve; nunca no repositório):
   - `NEXT_PUBLIC_SITE_URL` = `https://clubenauticosantacruz.pt`
   - `GOOGLE_API_KEY`
   - `DRIVE_PASTA_RELATORIOS`
   - `DRIVE_PASTA_NOTICIAS`
   - `DRIVE_FOLHA_CONTAS`
   - `DRIVE_PASTA_GALERIA`
5. Ligar o domínio `clubenauticosantacruz.pt` (e `www`) à aplicação e ativar
   o certificado SSL.

O branch `producao` só existe depois do primeiro merge para o `main` com a
pipeline verde. Para o criar logo, em GitHub → **Actions → Pipeline → Run
workflow** no `main`.

## Proteger o `main` (uma vez)

Para que nada chegue ao `main` sem testes, em GitHub → **Settings →
Branches → Add branch ruleset** (ou _Branch protection rules_) para `main`:

- Exigir pull request antes do merge.
- Exigir que o _status check_ **Verificar** passe.
- Não permitir _force push_ nem apagar o branch.

E para o `producao`: só a pipeline lhe deve escrever. Não se trabalha nele.

## Voltar atrás

Se uma versão publicada tiver um problema, faz-se _revert_ do merge no
`main` (botão **Revert** no pull request). A pipeline corre e publica a
versão anterior.
