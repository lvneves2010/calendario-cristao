/**
 * Cálculo da Páscoa e das celebrações móveis que dependem dela.
 *
 * Sem imports: os testes (testes/pascoa.test.mjs) carregam este arquivo direto no Node.
 * Todas as datas são meia-noite UTC, para o fuso e o horário de verão não
 * mudarem o dia. Formate sempre com timeZone: 'UTC'.
 */

/** Primeiro ano completo do calendário gregoriano; antes disso a fórmula não vale. */
export const ANO_MINIMO = 1583;
export const ANO_MAXIMO = 4099;

const DIA_MS = 86_400_000;

export interface Celebracao {
  nome: string;
  descricao: string;
  /** Dias antes (negativo) ou depois da Páscoa. */
  diasDaPascoa: number;
  data: Date;
}

/** Algoritmo gregoriano anônimo (Meeus/Jones/Butcher). */
export function calcularPascoa(ano: number): Date {
  const a = ano % 19;
  const b = Math.floor(ano / 100);
  const c = ano % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);

  const mes = Math.floor((h + l - 7 * m + 114) / 31);
  const dia = ((h + l - 7 * m + 114) % 31) + 1;

  return new Date(Date.UTC(ano, mes - 1, dia));
}

/** Em ordem cronológica. */
const MOVEIS: ReadonlyArray<Omit<Celebracao, 'data'>> = [
  { nome: 'Carnaval', diasDaPascoa: -47, descricao: 'Véspera do início da Quaresma' },
  { nome: 'Quarta-feira de Cinzas', diasDaPascoa: -46, descricao: 'Início da Quaresma' },
  { nome: 'Domingo de Ramos', diasDaPascoa: -7, descricao: 'Entrada de Jesus em Jerusalém; abre a Semana Santa' },
  { nome: 'Quinta-feira Santa', diasDaPascoa: -3, descricao: 'A Última Ceia' },
  { nome: 'Sexta-feira Santa', diasDaPascoa: -2, descricao: 'Paixão e morte de Jesus' },
  { nome: 'Sábado de Aleluia', diasDaPascoa: -1, descricao: 'Vigília Pascal' },
  { nome: 'Páscoa', diasDaPascoa: 0, descricao: 'Ressurreição de Jesus' },
  { nome: 'Ascensão', diasDaPascoa: 39, descricao: 'No Brasil, a Igreja Católica celebra no domingo seguinte' },
  { nome: 'Pentecostes', diasDaPascoa: 49, descricao: 'Descida do Espírito Santo' },
  { nome: 'Santíssima Trindade', diasDaPascoa: 56, descricao: 'Domingo depois de Pentecostes' },
  { nome: 'Corpus Christi', diasDaPascoa: 60, descricao: 'O Corpo e Sangue de Cristo' },
  { nome: 'Sagrado Coração de Jesus', diasDaPascoa: 68, descricao: 'Na semana seguinte a Corpus Christi' }
];

export function calcularDatasReligiosas(ano: number): Celebracao[] {
  const pascoa = calcularPascoa(ano).getTime();
  return MOVEIS.map(c => ({ ...c, data: new Date(pascoa + c.diasDaPascoa * DIA_MS) }));
}

/** O dia de hoje no fuso do aparelho, como meia-noite UTC. */
export function hojeUtc(agora = new Date()): Date {
  return new Date(Date.UTC(agora.getFullYear(), agora.getMonth(), agora.getDate()));
}

export function diasEntre(de: Date, ate: Date): number {
  return Math.round((ate.getTime() - de.getTime()) / DIA_MS);
}

/** A primeira celebração de hoje em diante (pode ser do ano que vem). */
export function proximaCelebracao(hoje: Date): Celebracao {
  const ano = hoje.getUTCFullYear();
  return (
    calcularDatasReligiosas(ano).find(c => c.data >= hoje) ?? calcularDatasReligiosas(ano + 1)[0]
  );
}
