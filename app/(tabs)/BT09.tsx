import React from "react";
import { View, Text, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type StepProps = {
  id: number;
  title: string;
  placeholder1?: string;
  placeholder2?: string;
  value1?: string;
  value2?: string;
  onChange1?: (text: string) => void;
  onChange2?: (text: string) => void;
  formData?: any;
};

export default function BT09({
  id,
  title,
  placeholder1,
  placeholder2,
  value1,
  value2,
  onChange1,
  onChange2,
  formData,
}: StepProps) {
  return (
    <SafeAreaView style={{ padding: 20 }}>
      <View>
        <Text>{id}/3</Text>
      </View>

      <View style={{ marginTop: 20 }}>
        <Text style={{ fontSize: 18, fontWeight: "bold" }}>
          Bước {id}: {title}
        </Text>

        {id === 3 ? (
          <View style={{ marginTop: 20 }}>
            <Text>Họ tên: {formData?.name}</Text>
            <Text>Tuổi: {formData?.age}</Text>
            <Text>Số điện thoại: {formData?.phone}</Text>
            <Text>Địa chỉ: {formData?.address}</Text>
          </View>
        ) : (
          <View style={{ marginTop: 20 }}>
            <TextInput
              placeholder={placeholder1}
              value={value1}
              onChangeText={onChange1}
              style={{
                borderWidth: 1,
                borderColor: "#ccc",
                marginBottom: 10,
                padding: 8,
                borderRadius: 5,
              }}
            />
            <TextInput
              placeholder={placeholder2}
              value={value2}
              onChangeText={onChange2}
              style={{
                borderWidth: 1,
                borderColor: "#ccc",
                padding: 8,
                borderRadius: 5,
              }}
            />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}
