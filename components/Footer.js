import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Footer() {
  const [feedback, setFeedback] = useState('');
  const [notice, setNotice] = useState('');

  function handleSubmit() {
    const value = feedback.trim();
    if (!value) { setNotice('Vui lòng nhập góp ý trước khi gửi.'); return; }
    setNotice(`Đã ghi nhận góp ý: "${value}"`);
    setFeedback('');
  }

  return (
    <View style={styles.footer}>
      <Text style={styles.copyright}>© 2026 | Letters Social Mini</Text>
      <View style={styles.form}>
        <TextInput style={styles.input} value={feedback} onChangeText={setFeedback} placeholder="Góp ý nhanh cho lớp học..." placeholderTextColor="#64748b" />
        <TouchableOpacity style={styles.button} onPress={handleSubmit}><Text style={styles.buttonText}>Gửi góp ý</Text></TouchableOpacity>
      </View>
      {!!notice && <Text style={styles.notice}>{notice}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  footer: { backgroundColor: '#e2e8f0', padding: 19, alignItems: 'center' },
  copyright: { color: '#334155', fontSize: 13, marginBottom: 12 },
  form: { width: '100%', maxWidth: 520, flexDirection: 'row', gap: 8 },
  input: { flex: 1, minWidth: 0, backgroundColor: '#fff', borderWidth: 1, borderColor: '#94a3b8', borderRadius: 7, paddingHorizontal: 10, paddingVertical: 9, color: '#0f172a', fontSize: 13 },
  button: { backgroundColor: '#00a18f', borderRadius: 7, paddingHorizontal: 12, justifyContent: 'center' },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 13 },
  notice: { color: '#334155', fontSize: 12, marginTop: 9, textAlign: 'center' },
});
