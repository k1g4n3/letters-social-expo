import { StyleSheet, Text, View } from 'react-native';

export default function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>Letters Social Mini</Text>
      <Text style={styles.subtitle}>Bảng tin lớp Ứng dụng Web</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { backgroundColor: '#00a18f', paddingVertical: 24, paddingHorizontal: 18, alignItems: 'center' },
  title: { color: '#fff', fontSize: 25, fontWeight: '800', marginBottom: 7, textAlign: 'center' },
  subtitle: { color: '#eafffb', fontSize: 14, textAlign: 'center' },
});
