# GameMath

O **GameMath** é um jogo educativo para alunos do 4º ano do Ensino Fundamental praticarem **multiplicação** e **divisão**. A proposta é aprender resolvendo questões e recebendo retorno sobre as respostas.

O jogo pode ser acessado pelo navegador, inclusive em um Chromebook com conexão à internet.

## Como começar

1. Abra o link do GameMath compartilhado pela equipe.
2. Na tela inicial, escolha se você é aluno ou professor.
3. Se ainda não tiver uma conta, selecione **Criar conta** e preencha os dados pedidos.

## Para alunos

### Criar uma conta

Na opção **Sou aluno**, escolha **Criar conta** e informe:

- um apelido;
- um PIN com 6 números;
- o código do professor ao qual deseja se vincular.

Guarde o apelido e o PIN para entrar novamente. A conta mantém o perfil e o desempenho do aluno.

### Entrar e jogar

1. Na opção **Sou aluno**, escolha **Entrar**.
2. Informe o apelido e o PIN cadastrados.
3. No perfil, selecione **Jogar agora**.
4. Escolha **Multiplicação** ou **Divisão**.
5. Leia a explicação da matéria e selecione **Começar a jogar**.
6. Leia cada questão, escolha uma alternativa e avance conforme as instruções na tela.
7. Ao terminar, confira o resultado da partida. O desempenho fica disponível no perfil.

### Pontos e titulações

Cada resposta certa soma **1 ponto** e cada resposta errada tira **1 ponto**. A pontuação considera todas as partidas concluídas de multiplicação e divisão e não fica abaixo de zero.

Por exemplo, em uma partida com 5 questões, 3 acertos e 2 erros dão **1 ponto** no total. Se as 5 respostas estiverem erradas, a partida desconta **5 pontos** da pontuação acumulada, até o mínimo de zero.

O perfil mostra a pontuação atual, a titulação alcançada e quantos pontos faltam para a próxima. As 10 titulações e seus pontos mínimos são:

| Titulação | Pontos mínimos acumulados |
|---|---:|
| Iniciante | 0 |
| Aprendiz | 20 |
| Explorador | 60 |
| Desbravador | 140 |
| Estrategista | 300 |
| Especialista | 620 |
| Mestre dos Cálculos | 1.260 |
| Guardião dos Números | 2.540 |
| Lenda dos Cálculos | 5.100 |
| Lenda do GameMath | 10.220 |

O custo de cada nova titulação dobra em relação à promoção anterior: primeiro são necessários 20 pontos; depois, mais 40; em seguida, mais 80, e assim por diante. Como os erros descontam pontos, a pontuação e a titulação podem diminuir também.

### Perfil e vínculo com o professor

No perfil, o aluno pode consultar o professor ao qual está vinculado e ver seu desempenho em multiplicação e divisão. Para trocar de professor, use **Trocar de professor** e informe o novo código. O aluno fica vinculado a um professor por vez.

Use **Sair da conta** ao terminar, especialmente em um dispositivo compartilhado.

## Para professores

1. Na tela inicial, escolha **Sou professor**.
2. Entre com o e-mail e a senha cadastrados. Para criar uma conta, escolha **Criar conta** e informe também o código convite recebido.
3. No painel do professor, consulte o código de vínculo e compartilhe-o com os alunos.
4. Acompanhe os alunos vinculados e os resultados das partidas exibidos no painel.
5. Em **Gerenciar perguntas**, cadastre perguntas para a sua turma. Escolha:
   - **como a pergunta aparece**: situação-problema em texto, **conta escrita** com um número faltando (por exemplo, 7 × ? = 56) ou **ilustração** com figuras em grupos;
   - **como o aluno responde**: escolhendo uma alternativa, **digitando o número** ou dizendo se a conta mostrada é **verdadeira ou falsa**.
   Depois preencha a conta, as respostas, as mensagens para quem errar e a explicação. A **prévia** mostra o que o aluno vai ver, e o botão **Sugerir** monta respostas erradas a partir da conta.
6. Uma pergunta só entra nas partidas depois de **ativada**, e o sistema confere enunciado, conta, respostas e mensagens antes de ativar. Perguntas criadas por você aparecem apenas para os seus alunos.
7. **Salvar como rascunho** guarda a pergunta sem mostrar aos alunos. Os rascunhos ficam na aba **Meus rascunhos**, onde dá para abrir, continuar editando, ativar ou excluir.
8. Para tirar uma pergunta das próximas partidas, use **Desativar**. Perguntas que já apareceram em partidas ficam guardadas no histórico e não podem ser alteradas nem excluídas; use **Duplicar** para criar uma versão nova.

## Conteúdo para estudar

A página **Aprender** (`/conteudo`) traz explicações curtas de multiplicação e divisão nos níveis fácil, médio e difícil, com exemplos em blocos. A tela "Antes de jogar" mostra um resumo do mesmo conteúdo.

## Banco de questões oficial (para a equipe)

As questões oficiais ficam em `content/questions/*.json` (uma por arquivo, nome no padrão `mult-facil-001.json`). As regras de validação ficam em `supabase/functions/_shared/question-rules.js` e são as mesmas usadas no painel do professor.

- `npm run questions:validate` confere todos os arquivos e mostra quantas questões ativas há em cada uma das 6 categorias.
- `npm run questions:build` gera `supabase/seeds/questions.sql`. Ele não gera nada se alguma questão tiver erro ou se alguma categoria tiver menos de 5 questões ativas (cada partida usa 5).
- `npm run questions:test` roda os testes das regras e da correção das respostas.

O banco oficial tem 66 perguntas, 11 em cada categoria, misturando os formatos: situação-problema, conta escrita para digitar o número, verdadeiro ou falso e ilustração.

Para publicar banco, funções e perguntas no Supabase, siga [docs/publicacao.md](docs/publicacao.md).

## Sobre o MVP

O GameMath está em desenvolvimento. No MVP, o foco é praticar multiplicação e divisão, manter o perfil do aluno e permitir que o professor acompanhe o desempenho dos alunos vinculados. As telas e os conteúdos podem mudar conforme o grupo aprimora a ferramenta.