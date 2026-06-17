import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { gastoStorage } from '../src/storage/gastoStorage';
import GastoForm from '../src/components/GastoForm';

export default function Cadastrar() {
  const router = useRouter();

  const salvarNovoGasto = async (gasto) => {
    await gastoStorage.save(gasto);
    // Volta para a listagem recarregando os dados
    router.replace('/'); 
  };

  return (
    <View style={styles.container}>
      <View style={styles.topo}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.voltar}>← Voltar</Text>
        </TouchableOpacity>
        <Text style={styles.titulo}>Novo Gasto</Text>
      </View>
      <GastoForm onSalvar={salvarNovoGasto} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f6fa', padding: 20, paddingTop: 50 },
  topo: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  voltar: { color: '#3498db', fontSize: 16, marginRight: 20 },
  titulo: { fontSize: 22, fontWeight: 'bold', color: '#333' }
});