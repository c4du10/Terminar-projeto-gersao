import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { gastoStorage } from '../src/storage/gastoStorage';
import { formatarMoeda } from '../src/utils/formatador';
import GastoItem from '../src/components/GastoItem';

export default function Home() {
  const [gastos, setGastos] = useState([]);
  const router = useRouter();

  const carregarGastos = async () => {
    const dados = await gastoStorage.getAll();
    setGastos(dados);
  };

  useEffect(() => {
    carregarGastos();
  }, []);

  const handleDeletar = async (id) => {
    const novaLista = await gastoStorage.delete(id);
    setGastos(novaLista);
  };

  // Calcular o total gasto dinamicamente
  const totalGasto = gastos.reduce((sum, item) => sum + item.valor, 0);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.tituloHeader}>Minha Carteira</Text>
        <Text style={styles.subtituloHeader}>Total Gasto</Text>
        <Text style={styles.total}>{formatarMoeda(totalGasto)}</Text>
      </View>

      <FlatList 
        data={gastos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <GastoItem gasto={item} onDelete={handleDeletar} />}
        contentContainerStyle={styles.lista}
        ListEmptyComponent={<Text style={styles.vazio}>Nenhum gasto cadastrado ainda.</Text>}
      />

      <TouchableOpacity style={styles.botaoFlutuante} onPress={() => router.push('/cadastrar')}>
        <Text style={styles.txtBotao}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f6fa' },
  header: { backgroundColor: '#2c3e50', padding: 30, paddingTop: 50, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
  tituloHeader: { color: '#fff', fontSize: 18, opacity: 0.8 },
  subtituloHeader: { color: '#fff', fontSize: 14, marginTop: 10, opacity: 0.6 },
  total: { color: '#fff', fontSize: 32, fontWeight: 'bold' },
  lista: { padding: 20 },
  vazio: { textAlign: 'center', color: '#999', marginTop: 40 },
  botaoFlutuante: {
    position: 'absolute', right: 20, bottom: 30,
    backgroundColor: '#2ecc71', width: 60, height: 60, borderRadius: 30,
    justifyContent: 'center', alignItems: 'center', elevation: 5
  },
  txtBotao: { color: '#fff', fontSize: 30, fontWeight: 'bold' }
});