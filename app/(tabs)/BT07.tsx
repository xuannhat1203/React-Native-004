import React, { useState } from "react";
import { Text, TextInput, TouchableOpacity, View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function BT07() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [errors, setErrors] = useState<{ fullName?: string; email?: string; password?: string; confirmPassword?: string }>({});
  const [success, setSuccess] = useState(false);

  const validateEmail = (mail: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(mail);
  };

  const submit = () => {
    const newErrors: typeof errors = {};

    if (!fullName.trim()) {
      newErrors.fullName = "Vui lòng nhập họ tên.";
    }

    if (!email.trim()) {
      newErrors.email = "Vui lòng nhập email.";
    } else if (!validateEmail(email)) {
      newErrors.email = "Email không hợp lệ.";
    }

    if (!password) {
      newErrors.password = "Vui lòng nhập mật khẩu.";
    } else if (password.length < 6) {
      newErrors.password = "Mật khẩu phải có ít nhất 6 kí tự.";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Vui lòng xác nhận mật khẩu.";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Mật khẩu không trùng khớp.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSuccess(true);
    } else {
      setSuccess(false);
    }
  };
  const onChangeFullName = (text: string) => {
    setFullName(text);
    setErrors(prev => ({ ...prev, fullName: undefined }));
    setSuccess(false);
  };
  const onChangeEmail = (text: string) => {
    setEmail(text);
    setErrors(prev => ({ ...prev, email: undefined }));
    setSuccess(false);
  };
  const onChangePassword = (text: string) => {
    setPassword(text);
    setErrors(prev => ({ ...prev, password: undefined, confirmPassword: undefined }));
    setSuccess(false);
  };
  const onChangeConfirmPassword = (text: string) => {
    setConfirmPassword(text);
    setErrors(prev => ({ ...prev, confirmPassword: undefined }));
    setSuccess(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Tạo tài khoản</Text>

      <View style={styles.inputWrapper}>
        <TextInput
          style={[styles.input, errors.fullName && styles.inputError]}
          placeholder="Họ và tên"
          value={fullName}
          onChangeText={onChangeFullName}
        />
        {errors.fullName && <Text style={styles.errorText}>{errors.fullName}</Text>}
      </View>

      <View style={styles.inputWrapper}>
        <TextInput
          style={[styles.input, errors.email && styles.inputError]}
          placeholder="Email"
          value={email}
          onChangeText={onChangeEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
      </View>

      <View style={styles.inputWrapper}>
        <TextInput
          style={[styles.input, errors.password && styles.inputError]}
          placeholder="Mật khẩu"
          secureTextEntry
          value={password}
          onChangeText={onChangePassword}
        />
        {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}
      </View>

      <View style={styles.inputWrapper}>
        <TextInput
          style={[styles.input, errors.confirmPassword && styles.inputError]}
          placeholder="Xác nhận mật khẩu"
          secureTextEntry
          value={confirmPassword}
          onChangeText={onChangeConfirmPassword}
        />
        {errors.confirmPassword && <Text style={styles.errorText}>{errors.confirmPassword}</Text>}
      </View>

      <TouchableOpacity style={[styles.button, success && styles.buttonDisabled]} onPress={submit} disabled={success}>
        <Text style={styles.buttonText}>ĐĂNG KÝ</Text>
      </TouchableOpacity>

      {success && (
        <View style={styles.successBox}>
          <Text style={styles.successText}>Đăng kí thành công!</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f8f8f8",justifyContent:'center' },
  title: { fontSize: 22, fontWeight: "bold", textAlign: "center", marginBottom: 20 },
  inputWrapper: { marginBottom: 12 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    backgroundColor: "#fff",
  },
  inputError: { borderColor: "red" },
  errorText: { color: "red", fontSize: 13, marginTop: 6 },
  button: {
    backgroundColor: "#007bff",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 8,
  },
  buttonDisabled: {
    backgroundColor: "#9ad0ff",
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  successBox: { marginTop: 16, alignItems: "center" },
  successText: { color: "green", fontSize: 16, fontWeight: "600" },
});
