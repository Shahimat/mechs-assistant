// Отдаёт YAML-файл как сырую строку (default-экспорт) — тот же контракт,
// что asset/source в rspack. Так `import cfg from '...yaml'` работает в Jest.
module.exports = {
  process(sourceText) {
    return { code: `module.exports = ${JSON.stringify(sourceText)};` };
  },
};
