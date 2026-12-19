import { StyleSheet, Text, View } from 'react-native';
import PostCard from './PostCard';

export default function NewsFeed({ posts, onLike }) {
  return (
    <View style={styles.feed}>
      <Text style={styles.heading}>Bảng tin ({posts.length} bài viết)</Text>
      {posts.map(post => <PostCard key={post.id} post={post} onLike={onLike} />)}
    </View>
  );
}

const styles = StyleSheet.create({ feed: { marginTop: 19 }, heading: { color: '#00a18f', fontSize: 20, fontWeight: '800', marginBottom: 4 } });
