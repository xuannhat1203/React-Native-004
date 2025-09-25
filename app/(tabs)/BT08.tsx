import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function ShopScreen() {
  const [cart, setCart] = useState(0);

  const products = [
    { name: 'iPhone', price: '30 triệu' },
    { name: 'Samsung', price: '25 triệu' },
    { name: 'MacBook', price: '26 triệu' },
  ];

  const addToCart = () => {
    setCart(cart + 1);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.counter}>Số mặt hàng trong giỏ: {cart}</Text>
      
      {products.map((product, index) => (
        <View key={index} style={styles.product}>
          <Text>{product.name} - {product.price}</Text>
          <TouchableOpacity style={styles.button} onPress={addToCart}>
            <Text style={styles.buttonText}>Thêm vào giỏ</Text>
          </TouchableOpacity>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  counter: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  product: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});