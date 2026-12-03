// Supabase FALSO, só para testar a tela do professor sem acessar o banco.
// Só é usado em desenvolvimento, com PUBLIC_USE_MOCK=true no .env.local.
// Ele imita as regras de acesso (RLS) de forma simplificada: testa a TELA,
// não substitui o teste com o banco real.

import {
  formFromQuestion,
  questionFromForm,
  validateDraft,
  validateQuestion,
} from "../../supabase/functions/_shared/question-rules.js";

type Row = Record<string, any>;

const USUARIOS = [
  { id: "t1", email: "prof@teste.com", password: "1234" },
  { id: "t2", email: "prof2@teste.com", password: "1234" },
  { id: "s1", email: "aluno@teste.com", password: "1234" },
];

const db: Record<string, Row[]> = {
  profiles: [
    { user_id: "t1", role: "teacher", nickname: "Prof Teste" },
    { user_id: "t2", role: "teacher", nickname: "Prof Outro" },
    { user_id: "s1", role: "student", nickname: "aluna-ana" },
    { user_id: "s2", role: "student", nickname: "aluno-bruno" },
    { user_id: "s3", role: "student", nickname: "aluna-carla" }, // turma do t2
    { user_id: "s4", role: "student", nickname: "aluno-davi" }, // desvinculado
    { user_id: "s5", role: "student", nickname: "aluna-novata" }, // sem partidas
  ],
  student_teacher_links: [
    { student_id: "s1", teacher_id: "t1", unlinked_at: null },
    { student_id: "s2", teacher_id: "t1", unlinked_at: null },
    { student_id: "s5", teacher_id: "t1", unlinked_at: null },
    { student_id: "s4", teacher_id: "t1", unlinked_at: "2026-10-01T10:00:00Z" },
    { student_id: "s3", teacher_id: "t2", unlinked_at: null },
  ],
  game_attempts: [
    { student_id: "s1", operation: "multiplication", total_questions: 5, correct_answers: 4, completed_at: "2026-11-05T14:00:00Z" },
    { student_id: "s1", operation: "division", total_questions: 5, correct_answers: 3, completed_at: "2026-11-06T09:30:00Z" },
    { student_id: "s2", operation: "multiplication", total_questions: 5, correct_answers: 5, completed_at: "2026-11-04T11:00:00Z" },
    { student_id: "s2", operation: "division", total_questions: 5, correct_answers: 2, completed_at: "2026-11-04T11:20:00Z" },
    { student_id: "s3", operation: "multiplication", total_questions: 5, correct_answers: 1, completed_at: "2026-11-03T08:00:00Z" },
    { student_id: "s4", operation: "division", total_questions: 5, correct_answers: 5, completed_at: "2026-09-20T08:00:00Z" },
  ],
};

const CHAVE = "mock-usuario";
const atual = (): string | null => {
  try { return localStorage.getItem(CHAVE); } catch { return null; }
};
const espera = (ms = 250) => new Promise((r) => setTimeout(r, ms));

const vinculadoAoProfessor = (alunoId: string, profId: string | null) =>
  db.student_teacher_links.some(
    (l) => l.student_id === alunoId && l.teacher_id === profId && l.unlinked_at === null,
  );

// Imita as políticas do banco: cada um só enxerga o que a regra permite.
function visiveis(tabela: string): Row[] {
  const eu = atual();
  if (!eu) return [];
  if (tabela === "profiles") {
    return db.profiles.filter(
      (p) => p.user_id === eu || (p.role === "student" && vinculadoAoProfessor(p.user_id, eu)),
    );
  }
  if (tabela === "student_teacher_links") {
    return db.student_teacher_links.filter((l) => l.student_id === eu || l.teacher_id === eu);
  }
  if (tabela === "game_attempts") {
    return db.game_attempts.filter((a) => a.student_id === eu || vinculadoAoProfessor(a.student_id, eu));
  }
  return [];
}

class Consulta {
  private filtros: ((r: Row) => boolean)[] = [];
  private ordem: { col: string; asc: boolean } | null = null;
  constructor(private tabela: string) {}

  select(_colunas?: string) { return this; }
  eq(col: string, v: unknown) { this.filtros.push((r) => r[col] === v); return this; }
  is(col: string, v: unknown) { this.filtros.push((r) => (r[col] ?? null) === v); return this; }
  in(col: string, vs: unknown[]) { this.filtros.push((r) => vs.includes(r[col])); return this; }
  order(col: string, op?: { ascending?: boolean }) {
    this.ordem = { col, asc: op?.ascending !== false };
    return this;
  }

  private async rodar() {
    await espera();
    let linhas = visiveis(this.tabela).filter((r) => this.filtros.every((f) => f(r)));
    if (this.ordem) {
      const { col, asc } = this.ordem;
      linhas = [...linhas].sort((a, b) => (a[col] > b[col] ? 1 : -1) * (asc ? 1 : -1));
    }
    return { data: linhas, error: null };
  }

  async maybeSingle() {
    const { data } = await this.rodar();
    return { data: data[0] ?? null, error: null };
  }

  // Permite usar "await" e Promise.all direto na consulta.
  then(ok: (v: any) => any, erro?: (e: any) => any) {
    return this.rodar().then(ok, erro);
  }
}

export const supabase: any = {
  auth: {
    async getSession() {
      const eu = atual();
      return { data: { session: eu ? { user: { id: eu } } : null } };
    },
    async signInWithPassword({ email, password }: { email: string; password: string }) {
      await espera();
      const u = USUARIOS.find((x) => x.email === email && x.password === password);
      if (!u) return { data: { user: null }, error: { message: "invalid" } };
      try { localStorage.setItem(CHAVE, u.id); } catch {}
      return { data: { user: { id: u.id } }, error: null };
    },
    async signOut() {
      try { localStorage.removeItem(CHAVE); } catch {}
      return { error: null };
    },
  },
  from: (tabela: string) => new Consulta(tabela),
  functions: {
    async invoke(nome: string, opcoes?: { body?: Row }) {
      await espera();
      const eu = atual();
      const perfil = db.profiles.find((p) => p.user_id === eu);
      if (nome === "teacher-code" && perfil?.role === "teacher") {
        return { data: { code: eu === "t1" ? "TESTE12345" : "OUTRO67890" }, error: null };
      }
      if (nome === "teacher-questions" && perfil?.role === "teacher") {
        return perguntasDoProfessor(eu!, opcoes?.body ?? {});
      }
      return { data: null, error: { message: "erro" } };
    },
  },
};

// ---------- Imitação da função teacher-questions ----------
// Usa as MESMAS regras do servidor (question-rules.js). Os dados ficam só na
// memória: recarregar a página volta ao estado inicial.

const OFICIAIS: Row[] = [
  {
    operation: "multiplication", difficulty: "easy",
    prompt: "O dragão tem 5 baús, e cada baú tem 4 moedas. Quantas moedas ele tem ao todo?",
    explanation: "5 baús com 4 moedas cada: 5 × 4 = 20 moedas.", a: 5, b: 4, correct_index: 1,
    options: [
      { text: "9", error_type: "added_instead_of_multiplied", feedback: "Opa! Você somou 5 + 4. Multiplicar é juntar 5 grupos de 4." },
      { text: "20", error_type: "other", feedback: "" },
      { text: "25", error_type: "adjacent_table_fact", feedback: "Quase lá! Você colocou uma moeda a mais em cada baú." },
    ],
  },
  {
    operation: "division", difficulty: "medium",
    prompt: "A loja tem 28 bolas e quer guardar todas em 4 caixas iguais. Quantas bolas vão em cada caixa?",
    explanation: "28 ÷ 4 = 7 bolas em cada caixa.", a: 28, b: 4, correct_index: 1,
    options: [
      { text: "24", error_type: "subtracted_instead_of_divided", feedback: "Parece que você subtraiu (28 - 4 = 24)." },
      { text: "7", error_type: "other", feedback: "" },
      { text: "4", error_type: "divisor_dividend_confusion", feedback: "Atenção! O 4 é o número de caixas." },
    ],
  },
];

let proximoId = 1;
const novoId = () => `00000000-0000-4000-9000-${String(proximoId++).padStart(12, "0")}`;
const agora = () => new Date().toISOString();

// Questões guardadas no formato completo (como no banco).
const questoes: Row[] = [
  ...OFICIAIS.map((f) => ({ ...questionFromForm(f, { id: novoId(), isActive: true }), created_by: null, usada: true, updated_at: "2026-11-01T10:00:00Z" })),
  {
    ...questionFromForm(
      { ...OFICIAIS[0], prompt: "Rascunho do professor: 3 caixas com 6 lápis. Quantos lápis?", a: 3, b: 6, options: [{ text: "18" }, { text: "" }, { text: "" }], correct_index: 0, explanation: "" },
      { id: novoId(), isActive: false },
    ),
    created_by: "t1", usada: false, updated_at: "2026-11-20T10:00:00Z",
  },
];

function respostaErro(status: number, error: string, problems: string[] = []) {
  const payload = { error, problems };
  return { data: null, error: { message: error, status, payload } };
}

function perguntasDoProfessor(eu: string, body: Row) {
  const minha = (id: unknown) => questoes.find((q) => q.id === id && q.created_by === eu);

  if (body.action === "list") {
    const lista = questoes
      .filter((q) => q.created_by === eu || (q.created_by === null && q.is_active))
      .map((q) => ({
        id: q.id,
        origin: q.created_by === eu ? "mine" : "official",
        is_active: q.is_active,
        used: q.usada,
        operation: q.operation,
        difficulty: q.difficulty,
        prompt: q.prompt,
        updated_at: q.updated_at,
        form: formFromQuestion(q),
        problems: q.created_by === eu ? validateQuestion({ ...q, is_active: true }) : [],
      }));
    return { data: { questions: lista }, error: null };
  }

  if (body.action === "save") {
    const ativar = body.activate === true;
    const q = questionFromForm(body.form, { isActive: ativar });
    const problemas = ativar ? validateQuestion(q, { requireId: false }) : validateDraft(q);
    if (problemas.length) {
      return respostaErro(422, ativar ? "A questão ainda não pode ser ativada." : "Não foi possível salvar o rascunho.", problemas);
    }
    if (body.id) {
      const atualQ = minha(body.id);
      if (!atualQ) return respostaErro(404, "Questão não encontrada entre as suas.");
      if (atualQ.usada) return respostaErro(409, "Esta questão já foi usada em partidas e não pode ser alterada. Desative-a e crie uma cópia.");
      Object.assign(atualQ, q, { id: atualQ.id, updated_at: agora() });
      return { data: { ok: true, id: atualQ.id, is_active: q.is_active }, error: null };
    }
    const id = novoId();
    questoes.push({ ...q, id, created_by: eu, usada: false, updated_at: agora() });
    return { data: { ok: true, id, is_active: q.is_active }, error: null };
  }

  if (body.action === "set_active") {
    const q = minha(body.id);
    if (!q) return respostaErro(404, "Questão não encontrada entre as suas.");
    if (body.active) {
      const problemas = validateQuestion({ ...q, is_active: true });
      if (problemas.length) return respostaErro(422, "A questão ainda não pode ser ativada.", problemas);
    }
    q.is_active = Boolean(body.active);
    q.updated_at = agora();
    return { data: { ok: true, id: q.id, is_active: q.is_active }, error: null };
  }

  if (body.action === "delete") {
    const q = minha(body.id);
    if (!q) return respostaErro(404, "Questão não encontrada entre as suas.");
    if (q.is_active) return respostaErro(409, "Desative a questão antes de excluir.");
    if (q.usada) return respostaErro(409, "Esta questão já foi usada em partidas. Ela fica guardada no histórico.");
    questoes.splice(questoes.indexOf(q), 1);
    return { data: { ok: true, id: q.id }, error: null };
  }

  return respostaErro(400, "Ação desconhecida.");
}
