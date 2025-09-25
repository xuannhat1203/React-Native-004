import React from 'react'
import { View, Text } from 'react-native'
import UserInfoCard from './UserInfoCard'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function BT01() {
  return (
    <SafeAreaView style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 12, textAlign: 'center' }}>
        Danh sách người dùng
      </Text>

      <View style={{ gap: 12 }}>
        <UserInfoCard 
          name="Nguyen Van A" 
          avatarUrl="https://i.pravatar.cc/300" 
          email="nguyenvana@example.com" 
        />
        <UserInfoCard 
          name="Tran Thi B" 
          avatarUrl="https://i.pravatar.cc/301" 
          email="tranthib@example.com" 
        />
      </View>
    </SafeAreaView>
  )
}
