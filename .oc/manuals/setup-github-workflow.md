# Настройка GitHub-репозитория: доступ, Pages, секреты и защита main

## Зачем и когда выполнять

Первичная настройка репозитория или изменение доступа к нему. Процедура
разделяет три роли:

- **Читатели** — все игроки, смотрят собранный сайт по публичному URL.
- **Редакторы данных** — доверенные игроки, правят Google Sheets; через
  GitHub не ходят.
- **Триггеры синхронизации** — 2-3 человека с write-доступом к
  репозиторию, нажимают `Run workflow` в GitHub Actions, когда пора
  подтянуть свежие данные.

Предпосылки: настроены Google Sheets и Service Account (manual
`setup-google-sheets.md`), репозиторий уже существует.

## Как устроен процесс

Рабочая ветка — `develop`; `main` хранит только то, что задеплоено. Все
правки идут в `develop`, в `main` они попадают через PR.

Четыре workflow в `.github/workflows/` разделены по стабильности
процесса:

- `sync-wiki.yml` — редко, через **Pull Request**: парсинг вики нестабилен,
  PR-diff обязателен для review. Sanity-check сверяет число мехов с публичным
  CSV калькулятора (`new.mechs.su/cms/wp-content/uploads/mechsearth/calc/mechs.txt`,
  `wc -l`); если чек сломан, PR закрывается без merge.
- `sync-sheets.yml` — часто, **прямой push в `main`**: Google Sheets API
  стабилен, overlay-правки точечные, редакторам не ждать review.
- `merge-develop-to-main.yml` — merge коммитов `develop → main` через
  `git merge --no-ff`, только по ручной кнопке `workflow_dispatch`. Если в
  `develop` нет новых коммитов, job завершается без merge-коммита и не
  триггерит deploy.
- `deploy.yml` — автомат по push в `main` (path-фильтр по исходникам и
  конфигам) и ручной повтор через `workflow_dispatch`.

Права на `workflow_dispatch` — у Collaborators с write-доступом.

## Шаги

1. Определи видимость репозитория. Ожидаемо: публичный — GitHub Pages
   работает бесплатно; данные защищены (ключ Service Account в секретах,
   редактирование Sheets — отдельная плоскость).
2. Добавь Collaborators: **Settings → Collaborators → Add people**, роль
   **Write**. Ожидаемо: приглашённые «триггеры» приняли приглашение и могут
   запускать workflow и мержить PR. Редакторам-игрокам без технического
   бэкграунда роль не давать.
3. Настрой GitHub Pages: **Settings → Pages**, Source — **GitHub Actions**
   (не «Deploy from a branch»), ветка `gh-pages` не нужна. Ожидаемо:
   настройка активна сразу; сайт публикуется по адресу
   `https://<username>.github.io/mechs-assistant/` — префикс задан в
   `apps/web/rspack.config.js` и роутере.
4. Проверь секреты (**Settings → Secrets and variables → Actions**):
   `GSHEETS_SA_KEY` и `MECHS_OVERLAY_SPREADSHEET_ID` (manual
   `setup-google-sheets.md`, шаг 7), `MERGE_PAT` — fine-grained PAT со
   scope `Contents: Read & write` (**Settings → Developer settings →
   Fine-grained tokens**). Ожидаемо: три секрета на месте.
5. Заведи Ruleset на `main` (**Settings → Rules → Rulesets → New branch
   ruleset**): Enforcement status **Active**, target branch `main`;
   **Require a pull request before merging** (Required approvals = 0);
   **Restrict deletions**; **Block force pushes**; Bypass list — роль
   `Write` со статусом **Always allow**. Ожидаемо: обычный collaborator с
   Write вынужден идти через PR; автор-admin технически может push'ить в
   `main` напрямую, но по договорённости работает через
   `develop → PR → main`.
6. Проверь ручку `sync-wiki`: **Actions → sync-wiki → Run workflow**.
   Ожидаемо: через 2-3 минуты появляется PR от синка с изменениями в
   `packages/shared/data/`; после review diff — merge, `deploy`
   запускается автоматически; если парсер сломан — PR закрывается без
   merge.
7. Проверь ручку `sync-sheets`: **Actions → sync-sheets → Run workflow**.
   Ожидаемо: новый коммит в `packages/shared/data/overrides/*.yml` в
   `main`, затем автоматический запуск `deploy`.
8. Проверь `merge-develop-to-main`: **Actions → merge-develop-to-main →
   Run workflow**. Ожидаемо: merge-коммит `develop → main` в истории
   `main`, затем автоматический запуск `deploy`.

## Если что-то пошло не так

- **Кнопки `Run workflow` нет** — у тебя нет write-доступа либо
  workflow-файл ещё не попал в ветку, из которой запускаешь.
- **`Permission denied` при `git push` внутри workflow** — в
  `permissions:` job пропущено `contents: write`, либо push в `main`
  идёт под `GITHUB_TOKEN`. Прямой push в `main` (`sync-sheets`,
  `merge-develop-to-main`) работает только под `MERGE_PAT`: он идёт от
  имени автора-человека и попадает под Write-bypass, а `GITHUB_TOKEN`
  действует от имени `github-actions[bot]`, которого bypass не покрывает.
- **`merge-develop-to-main` упал на конфликте** — разреши локально:
  `git checkout develop && git merge origin/main`, push, затем снова
  нажми кнопку.
- **Sheets sync упал** — проверь `secrets.GSHEETS_SA_KEY` и
  `MECHS_OVERLAY_SPREADSHEET_ID` в **Settings → Secrets**.
- **Wiki sync выдал слишком мало мехов** — сверься с калькулятором
  `mechs.txt` (см. выше), возможно вика поменяла разметку. Не мерж, чини
  парсер.
- **GitHub Pages не обновляется** — в **Settings → Pages** источник
  должен быть **GitHub Actions**, не «Deploy from a branch».
- **Второй разраб не может нажать кнопку** — проверь его роль в
  **Settings → Collaborators**, должно быть Write.

## Отключение

- Отозвать Collaborator у ненужных пользователей.
- Удалить секреты `GSHEETS_SA_KEY`, `MECHS_OVERLAY_SPREADSHEET_ID`,
  `MERGE_PAT`.
- В **Settings → Pages** отключить публикацию (Source: None).
