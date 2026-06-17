import React, { useState } from 'react';
import { View, TextInput, StyleSheet, Button, Alert } from 'react-native';

export default function GastoForm({ onSalvar }) {
  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');
  const [categoria, setCategoria] = useState('');

  const handleSubmeter = () => {
    if (!descricao || !valor || !categoria) {
      Alert.alert("Erro", "Por favor, preencha todos os campos.");
      return;
    }

    onSalvar({
      descricao,
      valor: parseFloat(valor.replace(',', '.')),
      categoria
    });

    setDescricao('');
    setValor('');
    setCategoria('');
  };

  return (
    <View style={styles.form}>
      <TextInput 
        style={styles.input} 
        placeholder="Descrição (ex: Mercado)" 
        value={descricao}
        onChangeText={setDescricao}
      />
      <TextInput 
        style={styles.input} 
        placeholder="Valor (ex: 45.90)" 
        keyboardType="numeric"
        value={valor}
        onChangeText={setValor}
      />
      <TextInput 
        style={styles.input} 
        placeholder="Categoria (ex: Alimentação)" 
        value={categoria}
        onChangeText={setCategoria}
      />
      <Button title="Salvar Gasto" color="#2ecc71" onPress={handleSubmeter} />
    </View>
  );
}

const styles = StyleSheet.create({
  form: { padding: 20, backgroundColor: '#fff', borderRadius: 8 },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    borderRadius: 6,
    marginBottom: 12,
    fontSize: 16
  }
});