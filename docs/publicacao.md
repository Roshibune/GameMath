# Publicar o GameMath (Supabase + site)

O site na Vercel atualiza sozinho quando a `main` muda. **O Supabase não.**
Banco, funções e perguntas oficiais precisam ser publicados à mão por alguém
com acesso ao projeto. Quando só o site é atualizado, aparecem erros como
"rascunhos que somem" ou "perguntas oficiais que não aparecem".

## Passo a passo

Rode na pasta do projeto, com o Supabase CLI logado (`npx supabase login`).

1. **Ligar ao projeto** (só na primeira vez):

   ```
   npx supabase link --project-ref <id-do-projeto>
   ```

2. **Aplicar as migrações do banco**. Isso aplica, na ordem, tudo que ainda falta
   em `supabase/migrations/` (perguntas do professor, turmas, personagem e novos
   formatos de pergunta):

   ```
   npx supabase db push
   ```

3. **Publicar as funções**. Use o CLI, e não o editor do painel: as funções de
   perguntas usam o arquivo compartilhado `supabase/functions/_shared/question-rules.js`,
   que só vai junto quando a publicação é feita pelo CLI.

   ```
   npx supabase functions deploy teacher-questions check-answer submit-attempt
   ```

   As outras funções (`teacher-classes`, `student-character` etc.) seguem o mesmo comando.

4. **Carregar o banco oficial de perguntas.** Abra o SQL Editor do Supabase, cole o
   conteúdo de `supabase/seeds/questions.sql` e rode. O arquivo pode ser rodado
   de novo sem duplicar nada. As perguntas criadas pelos professores não são afetadas.

5. **Conferir.** Cole `supabase/diagnostico-perguntas.sql` no SQL Editor e rode.
   Todas as linhas do bloco 1 devem dizer "sim", e o bloco 2 deve mostrar 11 perguntas
   ativas em cada uma das 6 categorias.

## Como saber se está tudo certo pelo site

- **Painel do professor → Gerenciar perguntas:** a aba "Oficiais" mostra 66 perguntas.
  Se aparecer um aviso amarelo no topo, ele diz o que falta: função não publicada,
  sessão expirada ou banco oficial vazio.
- **Salvar como rascunho:** o rascunho continua aberto no formulário e aparece na aba
  "Meus rascunhos".
- **Jogo do aluno:** em algumas partidas aparecem contas escritas ("7 × ? = 56"),
  perguntas para digitar o número, verdadeiro ou falso e perguntas com figuras.

## Quando mudar as perguntas oficiais

1. Edite ou crie arquivos em `content/questions/`.
2. `npm run questions:validate` confere tudo e mostra o equilíbrio por categoria.
3. `npm run questions:test` roda os testes das regras e da correção.
4. `npm run questions:build` gera de novo `supabase/seeds/questions.sql`.
5. Repita o passo 4 da publicação.

`npm run build` confere sozinho, no fim, que nenhum gabarito foi parar nos arquivos
do site (script `scripts/check-no-answer-leak.mjs`).
