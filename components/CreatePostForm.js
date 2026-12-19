import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Picker } from '@react-native-picker/picker';

const MAX_CONTENT_LENGTH = 250;
const topics = ['React', 'JavaScript', 'UI/UX', 'Chia sẻ học tập'];

function sanitizeText(rawText) {
  return rawText.replace(/<[^>]*>/g, '').replace(/[ \t]+/g, ' ').trim();
}

export default function CreatePostForm({ onAddPost }) {
  const [author, setAuthor] = useState('');
  const [topic, setTopic] = useState('React');
  const [content, setContent] = useState('');
  const [errors, setErrors] = useState({});

  function handleSubmit() {
    const cleanAuthor = sanitizeText(author);
    const cleanContent = sanitizeText(content);
    const nextErrors = {};
    if (!cleanAuthor) nextErrors.author = 'Vui lòng nhập tên tác giả.';
    else if (cleanAuthor.length < 2) nextErrors.author = 'Tên tác giả phải có ít nhất 2 ký tự.';
    if (!cleanContent) nextErrors.content = 'Nội dung bài viết không được để trống.';
    else if (cleanContent.length < 5) nextErrors.content = 'Nội dung bài viết cần tối thiểu 5 ký tự.';
    else if (cleanContent.length > MAX_CONTENT_LENGTH) nextErrors.content = `Nội dung không được vượt quá ${MAX_CONTENT_LENGTH} ký tự.`;
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    onAddPost({ author: cleanAuthor, topic, content: cleanContent });
    setAuthor(''); setTopic('React'); setContent(''); setErrors({});
  }

  return (
    <View style={styles.card}>
      <Text style={styles.heading}>Tạo bài viết mới</Text>
      <View style={styles.group}>
        <Text style={styles.label}>Tên tác giả</Text>
        <TextInput style={styles.input} value={author} onChangeText={value => { setAuthor(value); if (errors.author) setErrors(prev => ({ ...prev, author: '' })); }} placeholder="Nhập họ tên của bạn..." placeholderTextColor="#94a3b8" />
        {!!errors.author && <Text style={styles.error}>{errors.author}</Text>}
      </View>
      <View style={styles.group}>
        <Text style={styles.label}>Chủ đề</Text>
        <View style={styles.pickerWrap}>
          <Picker selectedValue={topic} onValueChange={setTopic} style={styles.picker}>
            {topics.map(item => <Picker.Item key={item} label={item} value={item} />)}
          </Picker>
        </View>
      </View>
      <View style={styles.group}>
        <Text style={styles.label}>Nội dung bài viết ({content.length}/{MAX_CONTENT_LENGTH})</Text>
        <TextInput style={[styles.input, styles.textArea]} value={content} onChangeText={value => { setContent(value); if (errors.content) setErrors(prev => ({ ...prev, content: '' })); }} placeholder="Bạn đang nghĩ gì về buổi học hôm nay?" placeholderTextColor="#94a3b8" multiline textAlignVertical="top" maxLength={MAX_CONTENT_LENGTH + 50} />
        {!!errors.content && <Text style={styles.error}>{errors.content}</Text>}
      </View>
      <TouchableOpacity style={styles.submit} onPress={handleSubmit} activeOpacity={0.8}><Text style={styles.submitText}>Đăng bài</Text></TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 18, marginBottom: 18, elevation: 3 },
  heading: { color: '#0e2926', fontSize: 19, fontWeight: '800', marginBottom: 16 },
  group: { marginBottom: 13 },
  label: { color: '#1e293b', fontSize: 14, fontWeight: '700', marginBottom: 6 },
  input: { borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 8, paddingHorizontal: 11, paddingVertical: 10, color: '#0f172a', fontSize: 14, backgroundColor: '#fff' },
  textArea: { minHeight: 88 },
  pickerWrap: { borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 8, overflow: 'hidden' },
  picker: { color: '#0f172a' },
  error: { color: '#dc2626', fontSize: 13, marginTop: 5 },
  submit: { alignSelf: 'flex-start', backgroundColor: '#00a18f', paddingVertical: 11, paddingHorizontal: 17, borderRadius: 8, marginTop: 2 },
  submitText: { color: '#fff', fontWeight: '700' },
});
