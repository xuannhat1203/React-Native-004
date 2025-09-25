import { ToggleLeft, ToggleRight } from 'lucide-react-native'
import React, { useEffect } from 'react'
import { ScrollView, Text, TextInput, TouchableOpacity, View, StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

type Props = {
  id: number,
  name: string,
  type: string,
  status: boolean
}

export default function BT10() {
  const [products, setProducts] = React.useState<Props[]>([
    { id: 1, name: 'Iphone 14 Pro Max', type: 'Điện thoại', status: true },
    { id: 2, name: 'Samsung Galaxy S23 Ultra', type: 'Điện thoại', status: true },
    { id: 3, name: 'Xiaomi Mi 13 Pro', type: 'Điện thoại', status: false },
    { id: 4, name: 'Macbook Pro M2 Max', type: 'Laptop', status: true },
    { id: 5, name: 'Dell XPS 13 Plus', type: 'Laptop', status: false },
    { id: 6, name: 'HP Spectre x360', type: 'Laptop', status: true },
    { id: 7, name: 'iPad Pro M2', type: 'Tablet', status: true },
    { id: 8, name: 'Samsung Galaxy Tab S 8 Ultra', type: 'Tablet', status: false },
    { id: 9, name: 'iPad Air 5', type: 'Tablet', status: true },
  ])

  const [checked, setChecked] = React.useState(false);
  const [productSearch, setProductSearch] = React.useState<Props[]>(products);
  const [searchText, setSearchText] = React.useState('');
  useEffect(() => {
    if (checked) {
      setProductSearch(products.filter(p => p.status)) 
    } else {
      setProductSearch(products) 
    }
  }, [checked, products]);
  const buttonSearch = () => {
    setProductSearch(products.filter(p => p.name.toLowerCase().includes(searchText.toLowerCase())));
  }
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchBox}>
        <TextInput 
          placeholder='Tìm kiếm theo tên sản phẩm' 
          style={styles.input} 
          value={searchText}
          onChangeText={setSearchText}
        />
        <TouchableOpacity style={styles.searchButton} onPress={buttonSearch}>
          <Text style={styles.searchButtonText}>Tìm kiếm</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.toggleBox}>
        <Text style={styles.toggleText}>Chỉ hiển thị hàng tồn trong kho</Text>
        <TouchableOpacity onPress={() => setChecked(!checked)}>
          {checked ? <ToggleRight color="green" size={28}/> : <ToggleLeft color="gray" size={28}/>}
        </TouchableOpacity>
      </View>
      <ScrollView style={styles.productList}>
        {productSearch.map((item) => (
          <View key={item.id} style={styles.productItem}>
            <Text style={styles.productName}>{item.name}</Text>
            <Text style={styles.productType}>{item.type}</Text>
            <Text style={[styles.productStatus, {color: item.status ? "green" : "red"}]}>
              {item.status ? 'Còn hàng' : 'Hết hàng'}
            </Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff"
  },
  searchBox: {
    flexDirection: "row",
    marginBottom: 12,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginRight: 8,
  },
  searchButton: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 14,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center"
  },
  searchButtonText: {
    color: "#fff",
    fontWeight: "600"
  },
  toggleBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#eee"
  },
  toggleText: {
    fontSize: 16,
    color: "#333"
  },
  productList: {
    marginTop: 8
  },
  productItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd"
  },
  productName: {
    flex: 1,
    fontWeight: "600",
    color: "#222"
  },
  productType: {
    flex: 0.8,
    color: "#555"
  },
  productStatus: {
    flex: 0.6,
    fontWeight: "500",
    textAlign: "right"
  }
})
