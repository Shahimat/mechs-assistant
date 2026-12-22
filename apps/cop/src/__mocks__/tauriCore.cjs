// В тестах Tauri-рантайма нет: isTauri()=false уводит createStore на
// localStorage-фолбэк, invoke не вызывается (Tauri-glue исключён из тестов).
module.exports = {
  isTauri: () => false,
  invoke: async () => {
    throw new Error('invoke недоступен в тестовой среде');
  },
};
