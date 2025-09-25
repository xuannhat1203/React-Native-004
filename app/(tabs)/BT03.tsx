import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Lightbulb, LightbulbOff } from "lucide-react-native";

export default function BT03() {
  const [status, setStatus] = React.useState<boolean>(false)

  return (
    <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <View>
        {status ? (
          <Lightbulb color="yellow" size={120} />
        ) : (
          <LightbulbOff color="gray" size={120} />
        )}
      </View>

      <TouchableOpacity
        style={{
          marginTop: 20,
          backgroundColor: status ? 'yellow' : 'gray',
          paddingVertical: 12,
          paddingHorizontal: 24,
          borderRadius: 8,
        }}
        onPress={() => setStatus(!status)}
      >
        <Text style={{ color: '#fff', fontSize: 16, fontWeight: '600' }}>
          {status ? 'Tắt Đèn' : 'Bật Đèn'}
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  )
}
