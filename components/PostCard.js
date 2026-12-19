import { useEffect, useRef, useState } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function PostCard({ post, onLike }) {
  const [showHeart, setShowHeart] = useState(false);
  const heartOpacity = useRef(new Animated.Value(0)).current;
  const heartTranslate = useRef(new Animated.Value(10)).current;
  const heartScale = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    if (!showHeart) return;
    heartOpacity.setValue(0);
    heartTranslate.setValue(10);
    heartScale.setValue(0.5);
    Animated.parallel([
      Animated.sequence([
        Animated.timing(heartOpacity, { toValue: 1, duration: 180, useNativeDriver: true }),
        Animated.timing(heartOpacity, { toValue: 0, duration: 720, useNativeDriver: true }),
      ]),
      Animated.sequence([
        Animated.spring(heartScale, { toValue: 1.2, useNativeDriver: true, speed: 18 }),
        Animated.timing(heartScale, { toValue: 1, duration: 650, useNativeDriver: true }),
      ]),
      Animated.timing(heartTranslate, { toValue: -65, duration: 900, useNativeDriver: true }),
    ]).start(({ finished }) => { if (finished) setShowHeart(false); });
  }, [showHeart, heartOpacity, heartTranslate, heartScale]);

  function handleLike() {
    const isLiking = !post.liked;
    onLike(post.id);
    setShowHeart(isLiking);
  }

  return (
    <View style={styles.card}>
      <View style={styles.meta}>
        <View style={styles.authorLine}>
          <Text style={styles.author}>{post.author}</Text>
          {!!post.topic && <Text style={styles.topic}>{post.topic}</Text>}
        </View>
        <Text style={styles.time}>{post.time}</Text>
      </View>
      <Text style={styles.content}>{post.content}</Text>
      <View style={styles.actions}>
        <Text style={styles.likes}>{post.likes} lượt thích</Text>
        <View style={styles.likeContainer}>
          {showHeart && <Animated.Text pointerEvents="none" style={[styles.floatingHeart, { opacity: heartOpacity, transform: [{ translateY: heartTranslate }, { scale: heartScale }] }]}>❤️</Animated.Text>}
          <TouchableOpacity onPress={handleLike} activeOpacity={0.75} style={[styles.likeButton, post.liked && styles.likedButton]}>
            <Text style={[styles.likeText, post.liked && styles.likedText]}>{post.liked ? '♥︎ Đã thích' : '♡ Thích'}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 17, marginVertical: 8, elevation: 2 },
  meta: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 },
  authorLine: { flex: 1, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 7 },
  author: { color: '#0f172a', fontWeight: '800', fontSize: 15 },
  topic: { color: '#008f87', backgroundColor: '#dbeafe', overflow: 'hidden', borderRadius: 20, paddingHorizontal: 8, paddingVertical: 3, fontSize: 11, fontWeight: '700' },
  time: { color: '#64748b', fontSize: 12 },
  content: { color: '#334155', fontSize: 15, lineHeight: 22, marginTop: 15, marginBottom: 18 },
  actions: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  likes: { color: '#64748b', fontSize: 13 },
  likeContainer: { position: 'relative' },
  floatingHeart: { position: 'absolute', zIndex: 2, alignSelf: 'center', bottom: '100%', fontSize: 29 },
  likeButton: { backgroundColor: '#00a18f', borderRadius: 8, paddingVertical: 9, paddingHorizontal: 14 },
  likeText: { color: '#fff', fontWeight: '700', fontSize: 13 },
  likedButton: { backgroundColor: '#ffe4f1' },
  likedText: { color: '#e11d48' },
});
