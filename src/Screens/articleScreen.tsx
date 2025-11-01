import React, { useMemo } from "react";
import {
  View,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Share,
  Linking,
} from "react-native";
import { Text, useTheme } from "react-native-paper";
import { RouteProp, useRoute, useNavigation } from "@react-navigation/native";
import { useBookmarks } from "../context/bookmarkContext";
import icons from "../assets/icons";

interface Article {
  title: string;
  url: string;
  urlToImage?: string;
  description?: string;
  content?: string;
  author?: string;
  source?: { name: string };
  publishedAt?: string;
}

type ArticleScreenRouteProp =
  RouteProp<{ Article: { article: Article } }, "Article">;

const ArticleScreen: React.FC = () => {
  const { colors } = useTheme();
  const route = useRoute<ArticleScreenRouteProp>();
  const { article } = route.params;

  const { addBookmark, removeBookmark, isBookmarked } = useBookmarks();
  const bookmarked = useMemo(() => isBookmarked(article.url), [article.url, isBookmarked]);

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${article.title}\n\nRead: ${article.url}`,
      });
    } catch (error: any) {
      console.warn("Share error:", error?.message ?? error);
    }
  };

  const toggleBookmark = () => {
    if (bookmarked) removeBookmark(article.url);
    else addBookmark(article);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Image Section (with overlay action buttons) */}
        <View>
          <Image
            source={{
              uri:
                article.urlToImage && article.urlToImage.startsWith("http")
                  ? article.urlToImage
                  : "https://via.placeholder.com/800x400.png?text=No+Image",
            }}
            style={styles.image}
          />

          {/* Floating action buttons on image */}
          <View style={styles.fabContainer} pointerEvents="box-none">
            <View style={styles.leftFabs}>
              {/* Use image for share action */}
              <TouchableOpacity
                onPress={handleShare}
                accessibilityLabel="Share article"
                style={[styles.fab, { backgroundColor: 'white' }]}
                activeOpacity={0.85}
              >
                <Image source={{ uri: icons.share }} style={styles.fabIcon} />
              </TouchableOpacity>
            </View>

            <View style={styles.rightFabs}>
              {/* Use image for bookmark (filled/outline) */}
              <TouchableOpacity
                onPress={toggleBookmark}
                accessibilityLabel={bookmarked ? 'Remove bookmark' : 'Add bookmark'}
                style={[styles.fab, { backgroundColor: colors.surface }]}
                activeOpacity={0.85}
              >
                <Image
                  source={{ uri: bookmarked ? icons.heartFilled : icons.heart}}
                  style={[styles.fabIcon, bookmarked ? {} : { tintColor: colors.onSurface } ]}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Info Section */}
        <View style={styles.content}>
          <Text
            variant="headlineSmall"
            style={[styles.title, { color: colors.onSurface }]}
          >
            {article.title}
          </Text>

          <Text
            variant="bodySmall"
            style={[styles.meta, { color: colors.onSurfaceVariant }]}
          >
            {article.author ? `By ${article.author}` : "Unknown Author"} •{" "}
            {article.source?.name || "Unknown Source"} •{" "}
            {article.publishedAt
              ? new Date(article.publishedAt).toLocaleDateString()
              : ""}
          </Text>

          {article.description ? (
            <Text
              variant="bodyMedium"
              style={[styles.description, { color: colors.onSurface }]}
            >
              {article.description}
            </Text>
          ) : null}

          <Text
            variant="bodyLarge"
            style={[styles.contentText, { color: colors.onSurface }]}
          >
            {article.content
              ? article.content.replace(/\[\+\d+ chars\]/, "")
              : "Full article content is not available from this source."}
          </Text>

          {/* Divider */}
          <View style={[styles.divider, { backgroundColor: colors.outline }]} />

          {/* Read original link */}
          <View style={styles.readOriginalRow}>
            <TouchableOpacity
              style={[styles.readOriginalButton, { backgroundColor: colors.primary }]}
              onPress={() => {
                Linking.openURL(article.url).catch((e) => console.warn('Cannot open url', e));
              }}
            >
              <Text style={[styles.readOriginalText, { color: colors.onPrimary }]}>Open in browser</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    elevation: 2,
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: "600",
    marginHorizontal: 8,
  },
  backButton: {
    padding: 8,
    marginRight: 4,
  },
  menuButton: {
    padding: 8,
    marginLeft: 4,
  },
  headerIcon: {
    width: 22,
    height: 22,
    tintColor: '#fff',
  },
  scrollContent: {
    marginTop: 20,
    paddingBottom: 30,
  },
  image: {
    width: "100%",
    height: 250,
  },
  content: {
    padding: 16,
  },
  title: {
    fontWeight: "700",
    marginBottom: 8,
  },
  meta: {
    fontSize: 13,
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 12,
  },
  contentText: {
    fontSize: 15,
    lineHeight: 23,
    marginBottom: 20,
  },
  divider: {
    height: 1,
    marginVertical: 16,
  },
  actionBar: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  actionButton: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: "center",
    marginHorizontal: 4,
  },
  actionText: {
    fontSize: 16,
    fontWeight: "600",
  },
  /* new fab and read-original styles */
  fabContainer: {
    position: 'absolute',
    left: 12,
    right: 12,
    top: 200,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  leftFabs: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rightFabs: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fab: {
    width: 44,
    height: 44,
    borderRadius: 22,
    elevation: 4,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#fff',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  fabIcon: {
    width: 22,
    height: 22,
    resizeMode: 'contain',
    color: '#fff',
  },
  readOriginalRow: {
    marginTop: 8,
    alignItems: 'center',
  },
  readOriginalButton: {
    width: '100%',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  readOriginalText: {
    fontSize: 16,
    fontWeight: '700',
  },
});

export default ArticleScreen;
