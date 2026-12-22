/**
 * Локальная ссылка на папку установленной игры: junction `MechsEarth/` в корне
 * репозитория → каталог клиента (дефолт `%LOCALAPPDATA%\MechsEarth`). Нужна,
 * чтобы читать файлы игры (конфиг, билды, ресурсы) командами из корня репо —
 * так они остаются в рабочей зоне агента. Идемпотентна.
 *
 * Использование:  npm run setup:game
 *                 npm run setup:game -- <путь к папке игры>
 *
 * Папка игры для агента — только чтение; `UserDefault.xml` содержит регданные
 * (email, лицензионный ключ) — в репозиторий не переносить. Сама ссылка в git
 * не попадает (`.gitignore`).
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const LINK_NAME = 'MechsEarth';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const linkPath = path.join(scriptDir, '..', '..', LINK_NAME);

function resolveTarget(): string | null {
  const fromArg = process.argv[2];
  if (fromArg) return path.resolve(fromArg);
  const localAppData = process.env.LOCALAPPDATA;
  return localAppData ? path.join(localAppData, 'MechsEarth') : null;
}

/** Windows-пути нечувствительны к регистру. */
function samePath(a: string, b: string): boolean {
  const toComparable = (p: string) => {
    const resolved = path.resolve(p);
    return process.platform === 'win32' ? resolved.toLowerCase() : resolved;
  };
  return toComparable(a) === toComparable(b);
}

function main(): void {
  const target = resolveTarget();
  if (!target) {
    throw new Error(
      '%LOCALAPPDATA% не задан — переди путь аргументом: npm run setup:game -- <путь>'
    );
  }
  if (!fs.existsSync(target) || !fs.statSync(target).isDirectory()) {
    throw new Error(`папка игры не найдена: ${target}`);
  }

  let existing: fs.Stats | null = null;
  try {
    existing = fs.lstatSync(linkPath);
  } catch {
    // ссылки ещё нет
  }

  if (existing && !existing.isSymbolicLink()) {
    throw new Error(`${LINK_NAME}/ уже существует и не является ссылкой — не трогаю`);
  }
  if (existing) {
    const current = fs.readlinkSync(linkPath);
    if (!samePath(current, target)) {
      throw new Error(
        `${LINK_NAME}/ ведёт на ${current}, а запрошено ${target} — убери её и запусти снова`
      );
    }
  } else {
    // junction, а не symlink: не нужны права администратора и режим разработчика
    fs.symlinkSync(target, linkPath, 'junction');
  }

  if (!fs.statSync(linkPath).isDirectory()) {
    throw new Error(`ссылка ${LINK_NAME}/ есть, но цель недоступна: ${target}`);
  }

  const state = existing ? 'уже настроено' : 'создано';
  console.log(`✓ ${LINK_NAME}/ → ${target} (${state})`);
}

try {
  main();
} catch (err) {
  console.error('setup:game failed:', err instanceof Error ? err.message : String(err));
  process.exit(1);
}
