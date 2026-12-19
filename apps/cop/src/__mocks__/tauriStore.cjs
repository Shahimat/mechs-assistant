// Заглушка LazyStore: реальный tauri-store в тестах не грузим (ESM +
// нет рантайма). createStore под isTauri()=false его и не инстанцирует.
class LazyStore {
  async get() {
    return undefined;
  }
  async set() {}
  async save() {}
}
module.exports = { LazyStore };
