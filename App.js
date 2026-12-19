import { useState } from 'react';
import { SafeAreaView, StatusBar, StyleSheet, Text, TouchableOpacity, View, ScrollView } from 'react-native';
import Header from './components/Header';
import CreatePostForm from './components/CreatePostForm';
import NewsFeed from './components/NewsFeed';
import Footer from './components/Footer';
import { initialPosts } from './data/posts';

export default function App() {
  const [posts, setPosts] = useState(initialPosts.map(post => ({ liked: false, ...post })));
  const [showFeed, setShowFeed] = useState(true);

  function handleAddPost(data) {
    const time = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
    setPosts(previous => [{ id: Date.now(), ...data, time, likes: 0, liked: false }, ...previous]);
  }

  function handleLike(id) {
    setPosts(previous => previous.map(post => {
      if (post.id !== id) return post;
      const liked = !post.liked;
      return { ...post, liked, likes: Math.max(0, post.likes + (liked ? 1 : -1)) };
    }));
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#007d6b" />
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        <Header />
        <View style={styles.page}>
          <CreatePostForm onAddPost={handleAddPost} />
          <TouchableOpacity style={styles.toggleButton} onPress={() => setShowFeed(value => !value)} activeOpacity={0.8}>
            <Text style={styles.buttonText}>{showFeed ? 'Ẩn bảng tin' : 'Hiện bảng tin'}</Text>
          </TouchableOpacity>
          {showFeed && <NewsFeed posts={posts} onLike={handleLike} />}
        </View>
        <Footer />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#0e2926' },
  scrollContent: { flexGrow: 1 },
  page: { width: '100%', maxWidth: 760, alignSelf: 'center', paddingHorizontal: 16, paddingTop: 22, paddingBottom: 28 },
  toggleButton: { alignSelf: 'flex-start', backgroundColor: '#00a18f', borderRadius: 8, paddingVertical: 11, paddingHorizontal: 16, marginTop: 2 },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 14 },
});
