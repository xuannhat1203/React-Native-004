import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function BT05() {
  const [vnd, setVnd] = useState('');
  const [usd, setUsd] = useState('');

  const rate = 25000; 

  const handleVndChange = (value: string) => {
    setVnd(value);
    const number = parseFloat(value);
    if (!isNaN(number)) {
      setUsd((number / rate).toFixed(2));
    } else {
      setUsd('');
    }
  };

  const handleUsdChange = (value: string) => {
    setUsd(value);
    const number = parseFloat(value);
    if (!isNaN(number)) {
      setVnd((number * rate).toFixed(0));
    } else {
      setVnd('');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Chuyển đổi tiền tệ</Text>

      <Text style={styles.label}>Số tiền (VND)</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={vnd}
        onChangeText={handleVndChange}
        placeholder="Nhập số tiền VND"
      />

      <Text style={styles.label}>Số tiền (USD)</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={usd}
        onChangeText={handleUsdChange}
        placeholder="Nhập số tiền USD"
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    backgroundColor: '#f9f9f9',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 30,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 6,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
});
