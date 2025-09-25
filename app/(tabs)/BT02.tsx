import React from 'react'
import { Text, TouchableOpacity, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context'

export default function BT02() {
  const [count, setCount] = React.useState(0);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.counter}>{count}</Text>

      <View style={styles.buttonGroup}>
        <TouchableOpacity style={styles.button} onPress={() => setCount(count + 1)}>
          <Text style={styles.buttonText}>Tăng</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, styles.buttonSecondary, count === 0 && styles.buttonDisabled]}
          onPress={() => setCount(count - 1)}
          disabled={count === 0} 
        >
          <Text style={styles.buttonText}>Giảm</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fafafa',
  },
  counter: {
    fontSize: 40,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: 12, 
  },
  button: {
    backgroundColor: '#3b82f6',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  buttonSecondary: {
    backgroundColor: '#ef4444',
  },
  buttonDisabled: {
    backgroundColor: '#aaa', 
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
