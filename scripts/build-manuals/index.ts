/**
 * Сборка PDF из Markdown-мануалов: `.oc/manuals/*.md` → `.build/manuals/*.pdf`.
 * PDF — производный артефакт для чтения и пересылки; исходник один — Markdown.
 *
 * Использование:  npm run build:manuals
 *                 npm run build:manuals -- <имена без .md>
 *
 * pdfmake верстает PDF чистым JS, без headless-браузера; кириллические Roboto
 * идут в комплекте, моноширинного шрифта в нём нет — код выделяется цветом
 * и подложкой.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';
import type { Token, Tokens } from 'marked';
import pdfmake from 'pdfmake';
import Roboto from 'pdfmake/fonts/Roboto.js';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(scriptDir, '..', '..');
const manualsDir = path.join(repoRoot, '.oc', 'manuals');
const outDir = path.join(repoRoot, '.build', 'manuals');

const COLORS = {
  text: '#1f2a2e',
  muted: '#7a8a90',
  heading: '#0f6f5c',
  code: '#0b5c4a',
  codeBg: '#edf3f3',
  link: '#0f5fa8',
  tableHeader: '#e8eef0',
  tableLine: '#c9d4d8',
  quote: '#4d5d63',
} as const;

const CONTENT_WIDTH = 511; // ширина A4 в pt минус поля 42+42
const PAGE_MARGINS: [number, number, number, number] = [42, 46, 42, 50];

type Run =
  | string
  | {
      text: string;
      bold?: boolean;
      italics?: boolean;
      color?: string;
      background?: string;
      link?: string;
      decoration?: 'underline' | 'lineThrough';
    };

interface RunStyle {
  bold?: boolean;
  italics?: boolean;
  color?: string;
  background?: string;
  link?: string;
  decoration?: 'underline' | 'lineThrough';
}

interface Line {
  type: 'line';
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  lineColor: string;
}

type Block =
  | {
      text: Run | Run[];
      style?: string;
      bold?: boolean;
      fillColor?: string;
      preserveLeadingSpaces?: boolean;
    }
  | { stack: Block[]; style?: string }
  | { ol: ListItem[]; start?: number; style?: string }
  | { ul: ListItem[]; style?: string }
  | {
      table: { headerRows?: number; widths?: string[]; body: Cell[][] };
      layout: string;
      style?: string;
    }
  | { canvas: Line[]; margin: [number, number, number, number] };

type ListItem = Run | Run[] | Block;
type Cell = Run | Run[] | Block;

function runs(tokens: Token[] | undefined, style: RunStyle = {}): Run[] {
  const out: Run[] = [];
  const push = (text: string, extra: RunStyle = {}) => {
    if (text) out.push({ text, ...style, ...extra });
  };
  for (const token of tokens ?? []) {
    switch (token.type) {
      case 'text': {
        out.push(...(token.tokens ? runs(token.tokens, style) : []));
        if (!token.tokens) push(token.text);
        break;
      }
      case 'escape':
        push(token.text);
        break;
      case 'checkbox':
        push(token.checked ? '[x] ' : '[ ] ');
        break;
      case 'strong':
        out.push(...runs(token.tokens, { ...style, bold: true }));
        break;
      case 'em':
        out.push(...runs(token.tokens, { ...style, italics: true }));
        break;
      case 'del':
        out.push(...runs(token.tokens, { ...style, decoration: 'lineThrough' }));
        break;
      case 'codespan':
        push(token.text, { color: COLORS.code, background: COLORS.codeBg });
        break;
      case 'link':
        out.push(...runs(token.tokens, { ...style, link: token.href, color: COLORS.link }));
        break;
      case 'br':
        push('\n');
        break;
      case 'image':
        push(token.href, { color: COLORS.link });
        break;
      default:
        push('raw' in token ? token.raw : '');
    }
  }
  return out;
}

// Tokens.Generic (type: string) не отсекается по дискриминанту switch — сужаем вручную.
function is<T extends Token>(token: Token, type: T['type']): token is T {
  return token.type === type;
}

function blocks(tokens: Token[]): Block[] {
  return tokens.flatMap((token): Block[] => {
    switch (token.type) {
      case 'space':
      case 'def':
        return [];
      case 'heading':
        return [{ text: runs(token.tokens), style: `h${Math.min(token.depth, 3)}` }];
      case 'paragraph':
      case 'text':
        return [{ text: runs(token.tokens), style: 'body' }];
      case 'code':
        return [{ text: token.text, style: 'code', preserveLeadingSpaces: true }];
      case 'blockquote':
        return is<Tokens.Blockquote>(token, 'blockquote')
          ? [{ stack: blocks(token.tokens), style: 'quote' }]
          : [];
      case 'list':
        return is<Tokens.List>(token, 'list') ? [list(token)] : [];
      case 'table':
        return is<Tokens.Table>(token, 'table') ? [table(token)] : [];
      case 'hr':
        return [
          {
            canvas: [
              { type: 'line', x1: 0, y1: 0, x2: CONTENT_WIDTH, y2: 0, lineColor: COLORS.tableLine },
            ],
            margin: [0, 8, 0, 8],
          },
        ];
      case 'html':
        return [
          {
            text: token.text
              .replace(/<[^>]+>/g, ' ')
              .replace(/\s+/g, ' ')
              .trim(),
            style: 'body',
          },
        ];
      default:
        return [{ text: 'raw' in token ? token.raw : '', style: 'body' }];
    }
  });
}

function list(token: Tokens.List): Block {
  const items = token.items.map((item) => listItem(item));
  if (!token.ordered) return { ul: items, style: 'list' };
  return { ol: items, start: token.start === '' ? undefined : token.start, style: 'list' };
}

function listItem(item: Tokens.ListItem): ListItem {
  const [first, ...rest] = item.tokens;
  const hasLead = first?.type === 'text' || first?.type === 'paragraph';
  const lead = hasLead ? runs(first.tokens) : [];
  const tail: Token[] = hasLead ? rest : item.tokens;
  if (tail.length === 0) return lead.length > 0 ? lead : '';
  return { stack: [{ text: lead, style: 'body' }, ...blocks(tail)] };
}

function table(token: Tokens.Table): Block {
  const cols = token.header.length;
  const widths =
    cols === 2 ? ['auto', '*'] : cols === 3 ? ['auto', '*', 'auto'] : Array(cols).fill('*');
  const cell = (tokens: Token[] | undefined): Cell => {
    const content = runs(tokens);
    return content.length > 0 ? content : '';
  };
  const header: Cell[] = token.header.map((c) => ({
    text: runs(c.tokens),
    bold: true,
    fillColor: COLORS.tableHeader,
  }));
  const body: Cell[][] = [header, ...token.rows.map((row) => row.map((c) => cell(c.tokens)))];
  return { table: { headerRows: 1, widths, body }, layout: 'lightHorizontalLines', style: 'table' };
}

function docDefinition(md: string, source: string): unknown {
  const tokens = marked.lexer(md);
  const title =
    tokens.find((t): t is Tokens.Heading => t.type === 'heading' && t.depth === 1)?.text ?? source;
  return {
    pageSize: 'A4',
    pageMargins: PAGE_MARGINS,
    info: { title },
    defaultStyle: { font: 'Roboto', fontSize: 10.5, lineHeight: 1.35, color: COLORS.text },
    styles: {
      h1: { fontSize: 20, bold: true, margin: [0, 0, 0, 12] },
      h2: { fontSize: 14, bold: true, color: COLORS.heading, margin: [0, 16, 0, 6] },
      h3: { fontSize: 12, bold: true, margin: [0, 12, 0, 4] },
      body: { margin: [0, 0, 0, 7] },
      code: {
        fontSize: 9,
        color: COLORS.code,
        background: COLORS.codeBg,
        lineHeight: 1.3,
        margin: [0, 2, 0, 8],
      },
      quote: { color: COLORS.quote, margin: [12, 2, 0, 8] },
      list: { margin: [0, 2, 0, 8] },
      table: { fontSize: 9, margin: [0, 2, 0, 10] },
    },
    footer: (page: number, total: number) => ({
      text: `${source} · ${page} / ${total}`,
      alignment: 'right',
      fontSize: 8,
      color: COLORS.muted,
    }),
    content: blocks(tokens),
  };
}

function rel(file: string): string {
  return path.relative(repoRoot, file).replace(/\\/g, '/');
}

async function main(): Promise<void> {
  const names = process.argv.slice(2);
  const files = names.length
    ? names
    : fs
        .readdirSync(manualsDir)
        .filter((f) => f.endsWith('.md'))
        .map((f) => path.basename(f, '.md'))
        .sort();
  fs.mkdirSync(outDir, { recursive: true });
  pdfmake.addFonts(Roboto);
  const allowedFonts = new Set(
    Object.values(Roboto)
      .flatMap((family) => Object.values(family))
      .map((file) => path.normalize(file).toLowerCase())
  );
  // Без сети и чужих файлов: только комплектные шрифты pdfmake.
  pdfmake.setUrlAccessPolicy(() => false);
  pdfmake.localAccessPolicy = (file: string) =>
    allowedFonts.has(path.normalize(file).toLowerCase());
  for (const name of files) {
    const srcPath = path.join(manualsDir, `${name}.md`);
    if (!fs.existsSync(srcPath)) throw new Error(`мануал не найден: ${rel(srcPath)}`);
    const source = rel(srcPath);
    const buffer = await pdfmake
      .createPdf(docDefinition(fs.readFileSync(srcPath, 'utf8'), source))
      .getBuffer();
    const outPath = path.join(outDir, `${name}.pdf`);
    fs.writeFileSync(outPath, buffer);
    const pages = (buffer.toString('latin1').match(/\/Type\s*\/Page(?![s\b])/g) ?? []).length;
    console.log(`✓ ${source} → ${rel(outPath)} (${pages} стр.)`);
  }
}

main().catch((err) => {
  console.error('build:manuals failed:', err instanceof Error ? err.message : String(err));
  process.exit(1);
});
