import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SafeAreaView,
  Image,
  TouchableOpacity,
} from 'react-native';
import { useTheme } from 'react-native-paper';
import { useBookmarks } from '../context/bookmarkContext';
import { useNavigation } from '@react-navigation/native';
import icons from '../assets/icons';

const BookmarkScreen: React.FC = () => {
  const { colors } = useTheme();
  const navigation = useNavigation<any>();
  const { bookmarks, removeBookmark } = useBookmarks();

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Image source={{ uri: icons.bookmark }} style={styles.emptyIcon} />
      <Text style={[styles.emptyTitle, { color: colors.onSurface }]}>No bookmarks yet</Text>
      <Text style={[styles.emptySubtitle, { color: colors.onSurfaceVariant }]}>Save articles to read later</Text>
      <TouchableOpacity
        style={[styles.ctaButton, { backgroundColor: colors.primary }]}
        onPress={() => navigation.navigate('Home')}
      >
        <Text style={[styles.ctaText, { color: colors.onPrimary }]}>Browse news</Text>
      </TouchableOpacity>
    </View>
  );

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: colors.surface }]}
      onPress={() => navigation.navigate('Article', { article: item })}
      activeOpacity={0.85}
    >
      <Image
        source={{ uri: item.urlToImage || 'https://via.placeholder.com/200x120.png?text=No+Image' }}
        style={styles.thumb}
      />

      <View style={styles.cardContent}>
        <Text numberOfLines={2} style={[styles.cardTitle, { color: colors.onSurface }]}>
          {item.title}
        </Text>
        <Text numberOfLines={1} style={[styles.cardMeta, { color: colors.onSurfaceVariant }]}>
          {item.source?.name || 'Unknown source'}
        </Text>
      </View>

      <TouchableOpacity
        onPress={() => removeBookmark(item.url)}
        accessibilityLabel="Remove bookmark"
        style={styles.removeButton}
      >
        <Image source={{ uri: icons.close }} style={[styles.removeIcon, { tintColor: colors.primary }]} />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}> 
      {bookmarks.length === 0 ? (
        renderEmpty()
      ) : (
        <FlatList
          data={bookmarks}
          keyExtractor={(i) => i.url}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  list: { padding: 12, paddingBottom: 40 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
    elevation: 2,
  },
  thumb: {
    width: 120,
    height: 80,
  },
  cardContent: {
    flex: 1,
    padding: 10,
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  cardMeta: {
    fontSize: 12,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  emptyIcon: {
    width: 96,
    height: 96,
    marginBottom: 16,
    tintColor: '#888',
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 16,
  },
  ctaButton: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 10,
  },
  ctaText: {
    fontWeight: '700',
  },
  removeButton: {
    padding: 8,
  },
  removeIcon: {
    width: 22,
    height: 22,
  },
});

export default BookmarkScreen;