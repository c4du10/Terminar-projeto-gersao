import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { formatarMoeda, formatarData } from '../utils/formatador';

export default function GastoItem({ gasto, onDelete }) {
  return (
    <View style={styles.container}>
      <View style={styles.info}>
        <Text style={styles.descricao}>{gasto.descricao}</Text>
        <Text style={styles.categoria}>{gasto.categoria}</Text>
        <Text style={styles.data}>{formatarData(gasto.data)}</Text>
      </View>
      <View style={styles.direita}>
        <Text style={styles.valor}>{formatarMoeda(gasto.valor)}</Text>
        <TouchableOpacity style={styles.botaoDeletar} onPress={() => onDelete(gasto.id)}>
          <Text style={styles.txtDeletar}>X</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'between',
    alignItems: 'center',
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  descricao: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  categoria: { fontSize: 12, color: '#666', marginVertical: 2 },
  data: { fontSize: 11, color: '#999' },
  valor: { fontSize: 16, fontWeight: 'bold', color: '#e74c3c', marginRight: 10 },
  botaoDeletar: { padding: 5 },
  txtDeletar: { color: '#ccc', fontWeight: 'bold' }
});