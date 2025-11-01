import React from 'react';
import { StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Card, Text, useTheme } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';

interface Article {
  title: string;
  url: string;
  urlToImage?: string;
  description?: string;
  author?: string;
  source?: { name: string };
  publishedAt?: string;
}

interface Props {
  article: Article;
}

const ArticleCard: React.FC<Props> = ({ article }) => {
  const { colors } = useTheme();
  const navigation = useNavigation<any>();

  const handlePress = () => {
    navigation.navigate('Article', { article });
  };

  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={0.9}>
      <Card style={[styles.card, { backgroundColor: colors.surface }]}>
        <Image
          source={
            article?.urlToImage && article.urlToImage.startsWith('http')
              ? { uri: article.urlToImage }
              : { uri: 'https://via.placeholder.com/400x200.png?text=No+Image+Available' } // fallback placeholder
          }
          style={styles.image}
          resizeMode="cover"
        />

        <Card.Content style={{ padding: 10 }}>
          <Text
            variant="titleMedium"
            style={[styles.title, { color: colors.onSurface }]}
            numberOfLines={2}
          >
            {article.title}
          </Text>

          <Text
            variant="bodySmall"
            style={{ color: colors.onSurfaceVariant, marginTop: 5 }}
            numberOfLines={3}
          >
            {article.description || 'No description available.'}
          </Text>

          <Text
            variant="labelSmall"
            style={{ marginTop: 8, color: colors.primary }}
          >
            {article.source?.name || 'Unknown Source'} •{' '}
            {new Date(article.publishedAt || '').toLocaleDateString()}
          </Text>
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    marginVertical: 8,
    borderRadius: 16,
    elevation: 3,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 180,
  },
  title: {
    fontWeight: '700',
  },
});

export default ArticleCard;
