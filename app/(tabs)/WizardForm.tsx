import React, { useState } from "react";
import { View, Button } from "react-native";
import BT09 from "./BT09";
import { SafeAreaView } from "react-native-safe-area-context";

export default function WizardForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    phone: "",
    address: "",
  });

  const nextStep = () => {
    if (step < 3) setStep(step + 1);
    else console.log("Hoàn tất:", formData); 
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <SafeAreaView style={{ flex: 1, justifyContent: "center" }}>
      {step === 1 && (
        <BT09
          id={1}
          title="Thông tin cá nhân"
          placeholder1="Nhập tên"
          placeholder2="Nhập tuổi"
          value1={formData.name}
          value2={formData.age}
          onChange1={(text) => setFormData({ ...formData, name: text })}
          onChange2={(text) => setFormData({ ...formData, age: text })}
        />
      )}

      {step === 2 && (
        <BT09
          id={2}
          title="Thông tin liên hệ"
          placeholder1="Nhập số điện thoại"
          placeholder2="Nhập địa chỉ"
          value1={formData.phone}
          value2={formData.address}
          onChange1={(text) => setFormData({ ...formData, phone: text })}
          onChange2={(text) => setFormData({ ...formData, address: text })}
        />
      )}

      {step === 3 && (
        <BT09 id={3} title="Xem lại và Xác nhận" formData={formData} />
      )}

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          margin: 20,
        }}
      >
        {step > 1 && <Button title="Quay lại" onPress={prevStep} />}
        <Button
          title={step === 3 ? "Hoàn tất" : "Tiếp theo"}
          onPress={nextStep}
        />
      </View>
    </SafeAreaView>
  );
}
