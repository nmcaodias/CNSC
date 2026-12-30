/**
 * O convite para partilhar fotografias, documentos e memórias com o arquivo
 * do clube. Aparece na História e na Galeria: abre um email já com o que o
 * arquivo precisa de saber.
 */
import { clube } from "./clube";

const mensagem = `Olá,

Quero partilhar com o arquivo do clube (fotografia, documento ou memória, em anexo ou contada aqui):

O que é:
Quem aparece:
Onde foi:
Ano, mesmo que aproximado:

O meu nome:
Podem publicar no site do clube? Sim / Não
`;

export const emailParaOArquivo = `mailto:${clube.contactos.email}?subject=${encodeURIComponent("Para o arquivo do clube")}&body=${encodeURIComponent(mensagem)}`;
