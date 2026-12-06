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
    { user_id: "s3", role: "student", nickname: "aluna-carla" },
    { user_id: "s4", role: "student", nickname: "aluno-davi" },
    { user_id: "s5", role: "student", nickname: "aluna-novata" },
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

const ALUNO = "s1";
const OPCIONAIS = ["costas", "oculos", "cabeca", "acessorio"];
const TITULOS = [
  ["Iniciante", 0],
  ["Aprendiz", 20],
  ["Explorador", 60],
  ["Desbravador", 140],
  ["Estrategista", 300],
  ["Especialista", 620],
  ["Mestre dos Cálculos", 1260],
  ["Guardião dos Números", 2540],
  ["Lenda dos Cálculos", 5100],
  ["Lenda do GameMath", 10220],
] as const;

const CATALOGO: [string, string, string, number, boolean][] = [
  ["corpo-azul", "Corpo azul", "corpo", 0, true],
  ["corpo-verde", "Corpo verde", "corpo", 1, false],
  ["corpo-laranja", "Corpo laranja", "corpo", 4, false],
  ["corpo-roxo", "Corpo roxo", "corpo", 8, false],
  ["roupa-camiseta", "Camiseta GameMath", "roupa", 0, true],
  ["roupa-colete", "Colete de explorador", "roupa", 3, false],
  ["roupa-jaleco", "Jaleco de cientista", "roupa", 5, false],
  ["roupa-armadura", "Armadura de cálculo", "roupa", 7, false],
  ["calcado-tenis", "Tênis veloz", "calcado", 0, true],
  ["calcado-bota", "Botas de aventura", "calcado", 5, false],
  ["cabeca-bone", "Boné vermelho", "cabeca", 1, false],
  ["cabeca-capacete", "Capacete de explorador", "cabeca", 3, false],
  ["cabeca-mago", "Chapéu de mago dos números", "cabeca", 6, false],
  ["cabeca-coroa", "Coroa dourada", "cabeca", 8, false],
  ["oculos-redondo", "Óculos redondos", "oculos", 2, false],
  ["oculos-escuro", "Óculos escuros", "oculos", 4, false],
  ["acessorio-cachecol", "Cachecol listrado", "acessorio", 6, false],
  ["acessorio-medalha", "Medalha de lenda", "acessorio", 9, false],
  ["costas-mochila", "Mochila de aventura", "costas", 2, false],
  ["costas-capa", "Capa de guardião", "costas", 7, false],
  ["costas-asas", "Asas douradas", "costas", 9, false],
];

const ITENS: Row[] = CATALOGO.map(([id, name, category, required_title, is_default], indice) => ({
  id,
  name,
  category,
  required_title,
  is_default,
  sort_order: indice,
}));

const CHAVE_USUARIO = "mock-usuario";
const CHAVE_PARTIDAS = "mock-partidas";
const CHAVE_LIBERADOS = "mock-liberados";
const CHAVE_EQUIPADOS = "mock-equipados";

const espera = (ms = 250) => new Promise((r) => setTimeout(r, ms));

function ler<T>(chave: string, padrao: T): T {
  try {
    const texto = localStorage.getItem(chave);
    return texto ? (JSON.parse(texto) as T) : padrao;
  } catch {
    return padrao;
  }
}

function gravar(chave: string, valor: unknown) {
  try {
    localStorage.setItem(chave, JSON.stringify(valor));
  } catch {
    return;
  }
}

const atual = (): string | null => {
  try {
    const gravado = localStorage.getItem(CHAVE_USUARIO);
    if (gravado) return gravado;
  } catch {
    return null;
  }
  if (typeof location !== "undefined" && /^\/(aluno|dev\/personagem)/.test(location.pathname)) {
    return ALUNO;
  }
  return null;
};

function partidasDoAluno(): Row[] {
  return [...db.game_attempts.filter((a) => a.student_id === ALUNO), ...ler<Row[]>(CHAVE_PARTIDAS, [])].sort(
    (a, b) => (a.completed_at > b.completed_at ? 1 : -1),
  );
}

function pontosAtuais(): number {
  const soma = partidasDoAluno().reduce((t, p) => t + 2 * p.correct_answers - p.total_questions, 0);
  return Math.max(0, soma);
}

function pontosMaximos(): number {
  let corrente = 0;
  let maximo = 0;
  for (const p of partidasDoAluno()) {
    corrente += 2 * p.correct_answers - p.total_questions;
    maximo = Math.max(maximo, corrente);
  }
  return maximo;
}

function tituloPara(pontos: number): number {
  return TITULOS.filter(([, minimo]) => minimo <= pontos).length - 1;
}

function sincronizar() {
  const titulo = tituloPara(pontosMaximos());
  const liberados = new Set<string>(ler<string[]>(CHAVE_LIBERADOS, []));
  for (const item of ITENS) if (item.required_title <= titulo) liberados.add(item.id);
  gravar(CHAVE_LIBERADOS, [...liberados]);

  const equipados = ler<Record<string, string>>(CHAVE_EQUIPADOS, {});
  for (const item of ITENS) if (item.is_default && !equipados[item.category]) equipados[item.category] = item.id;
  gravar(CHAVE_EQUIPADOS, equipados);
}

const vinculadoAoProfessor = (alunoId: string, profId: string | null) =>
  db.student_teacher_links.some(
    (l) => l.student_id === alunoId && l.teacher_id === profId && l.unlinked_at === null,
  );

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
    const todas = [...db.game_attempts, ...ler<Row[]>(CHAVE_PARTIDAS, [])];
    return todas.filter((a) => a.student_id === eu || vinculadoAoProfessor(a.student_id, eu));
  }
  if (tabela === "character_items") return ITENS;
  if (tabela === "student_unlocked_items") {
    if (eu !== ALUNO) return [];
    sincronizar();
    return ler<string[]>(CHAVE_LIBERADOS, []).map((item_id) => ({ student_id: ALUNO, item_id }));
  }
  if (tabela === "student_equipped_items") {
    if (eu !== ALUNO) return [];
    sincronizar();
    return Object.entries(ler<Record<string, string>>(CHAVE_EQUIPADOS, {})).map(([category, item_id]) => ({
      student_id: ALUNO,
      category,
      item_id,
    }));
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

  then(ok: (v: any) => any, erro?: (e: any) => any) {
    return this.rodar().then(ok, erro);
  }
}

function recusar(mensagem: string, status: number) {
  return {
    data: null,
    error: { context: new Response(JSON.stringify({ error: mensagem }), { status }) },
  };
}

function acaoDoPersonagem(corpo: Row) {
  sincronizar();
  const equipados = ler<Record<string, string>>(CHAVE_EQUIPADOS, {});

  if (corpo.action === "equip") {
    const item = ITENS.find((i) => i.id === corpo.itemId);
    if (!item) return recusar("Esse item não existe.", 404);
    if (!ler<string[]>(CHAVE_LIBERADOS, []).includes(item.id)) {
      return recusar("Esse item ainda está bloqueado.", 403);
    }
    equipados[item.category] = item.id;
    gravar(CHAVE_EQUIPADOS, equipados);
    return { data: { ok: true }, error: null };
  }

  if (corpo.action === "unequip") {
    if (!OPCIONAIS.includes(corpo.category)) {
      return recusar("Essa parte do personagem não pode ficar vazia.", 400);
    }
    delete equipados[corpo.category];
    gravar(CHAVE_EQUIPADOS, equipados);
    return { data: { ok: true }, error: null };
  }

  return recusar("Ação inválida.", 400);
}

export const ferramentasDeTeste = {
  adicionarPartida(acertos: number, total = 5) {
    const partidas = ler<Row[]>(CHAVE_PARTIDAS, []);
    partidas.push({
      student_id: ALUNO,
      operation: "multiplication",
      difficulty: "easy",
      total_questions: total,
      correct_answers: acertos,
      completed_at: new Date().toISOString(),
    });
    gravar(CHAVE_PARTIDAS, partidas);
    sincronizar();
  },
  reiniciar() {
    for (const chave of [CHAVE_PARTIDAS, CHAVE_LIBERADOS, CHAVE_EQUIPADOS]) {
      try {
        localStorage.removeItem(chave);
      } catch {
        continue;
      }
    }
    sincronizar();
  },
  resumo() {
    sincronizar();
    const atuais = pontosAtuais();
    const maximos = pontosMaximos();
    return {
      pontosAtuais: atuais,
      titulacaoAtual: TITULOS[tituloPara(atuais)][0],
      titulacaoMaxima: TITULOS[tituloPara(maximos)][0],
      itensLiberados: ler<string[]>(CHAVE_LIBERADOS, []).length,
      itensNoCatalogo: ITENS.length,
    };
  },
};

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
      gravar(CHAVE_USUARIO, u.id);
      return { data: { user: { id: u.id } }, error: null };
    },
    async signOut() {
      try {
        localStorage.removeItem(CHAVE_USUARIO);
      } catch {
        return { error: null };
      }
      return { error: null };
    },
  },
  from: (tabela: string) => new Consulta(tabela),
  functions: {
    async invoke(nome: string, opcoes?: { body?: Row }) {
      await espera();
      const eu = atual();
      const corpo = opcoes?.body ?? {};
      const perfil = db.profiles.find((p) => p.user_id === eu);

      if (nome === "teacher-code" && perfil?.role === "teacher") {
        return { data: { code: eu === "t1" ? "TESTE12345" : "OUTRO67890" }, error: null };
      }

      if (nome === "student-link" && perfil?.role === "student" && corpo.action === "status") {
        const vinculo = db.student_teacher_links.find((l) => l.student_id === eu && l.unlinked_at === null);
        const professor = vinculo && db.profiles.find((p) => p.user_id === vinculo.teacher_id);
        return {
          data: professor ? { linked: true, teacherNickname: professor.nickname } : { linked: false },
          error: null,
        };
      }

      if (nome === "student-character" && perfil?.role === "student") {
        return acaoDoPersonagem(corpo);
      }

      return { data: null, error: { message: "erro" } };
    },
  },
};
