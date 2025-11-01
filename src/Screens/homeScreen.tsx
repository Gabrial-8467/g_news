import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  FlatList,
  RefreshControl,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { fetchTopHeadlines } from '../data/newsApi';
import ArticleCard from '../components/articleCard';
import SearchBar from '../components/searchBar';
import Category from '../components/category';
import Loader from '../components/Loader'; // ✅ lowercase fixed


interface Article {
  title: string;
  url: string;
  urlToImage?: string;
  description?: string;
  author?: string;
  source?: { name: string };
  publishedAt?: string;
}

const Home: React.FC = () => {
  const { colors } = useTheme();

  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [category, setCategory] = useState<string>('general');

  // 🔹 Fetch News
  const loadNews = useCallback(async (cat = 'general') => {
    try {
      setLoading(true);
      const data = await fetchTopHeadlines(cat);

      // ✅ Handle if API response has a different structure
      const newsList = data?.articles || data || [];
      console.log('Fetched articles count:', newsList.length);

      setArticles(newsList);
    } catch (error) {
      console.error('Error fetching news:', error);
      setArticles([]); // prevent blank state crash
    } finally {
      setLoading(false);
    }
  }, []);

  // 🔹 Fetch on mount & when category changes
  useEffect(() => {
    loadNews(category);
  }, [category, loadNews]);

  // 🔄 Pull-to-refresh
  const onRefresh = async () => {
    setRefreshing(true);
    await loadNews(category);
    setRefreshing(false);
  };

  // 🔍 Filter based on search
  const filteredArticles = articles.filter((item) =>
    item.title?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // 🌀 Loader while fetching
  if (loading) {
    return <Loader message="Fetching latest news..." />;
  }

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
    >
      <View style={styles.container}>
        {/* 🔍 Search */}
        <SearchBar query={searchQuery} setQuery={setSearchQuery} />

        {/* 🗂 Category */}
        <Category selected={category} onSelect={setCategory} />

        {/* 📰 News List */}
        {filteredArticles.length > 0 ? (
          <FlatList
            data={filteredArticles}
            keyExtractor={(item) => item.url}
            renderItem={({ item }) => <ArticleCard article={item} />}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContainer}
          />
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={{ color: colors.onSurfaceVariant }}>
              No articles found.
            </Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 10,
    paddingTop: 6,
  },
  listContainer: {
    paddingBottom: 100,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
  },
});

export default Home;
