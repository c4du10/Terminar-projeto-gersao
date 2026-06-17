import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@carteira_gastos:transacoes';

export const gastoStorage = {
  // Buscar todos os gastos salvos
  async getAll() {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error("Erro ao buscar gastos:", error);
      return [];
    }
  },

  // Salvar um novo gasto
  async save(novoGasto) {
    try {
      const gastosAtuais = await this.getAll();
      const gastoComId = {
        ...novoGasto,
        id: String(Date.now()), // Gerador de ID único simples
        data: new Date().toISOString()
      };
      
      const novaLista = [gastoComId, ...gastosAtuais];
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(novaLista));
      return novaLista;
    } catch (error) {
      console.error("Erro ao salvar gasto:", error);
      throw error;
    }
  },

  // Deletar um gasto
  async delete(id) {
    try {
      const gastosAtuais = await this.getAll();
      const novaLista = gastosAtuais.filter(gasto => gasto.id !== id);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(novaLista));
      return novaLista;
    } catch (error) {
      console.error("Erro ao deletar gasto:", error);
      throw error;
    }
  }
};