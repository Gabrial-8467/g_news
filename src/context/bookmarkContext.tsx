import React, { createContext, useContext, useState, ReactNode, useEffect, useCallback } from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';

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

interface BookmarkContextType {
  bookmarks: Article[];
  addBookmark: (article: Article) => void;
  removeBookmark: (url: string) => void;
  isBookmarked: (url: string) => boolean;
}

const BookmarkContext = createContext<BookmarkContextType | undefined>(undefined);

export const BookmarkProvider = ({ children }: { children: ReactNode }) => {
  const [bookmarks, setBookmarks] = useState<Article[]>([]);
  const STORAGE_KEY = 'BOOKMARKS_V1';

  // Load bookmarks from storage on mount
  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (!mounted) return;
        if (raw) {
          const parsed: Article[] = JSON.parse(raw);
          setBookmarks(parsed);
        }
      } catch (e) {
        console.warn('Failed to load bookmarks from storage', e);
      }
    };
    load();
    return () => { mounted = false };
  }, []);

  // Persist bookmarks whenever they change
  useEffect(() => {
    const save = async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
      } catch (e) {
        console.warn('Failed to save bookmarks to storage', e);
      }
    };
    save();
  }, [bookmarks]);

  const addBookmark = useCallback((article: Article) => {
    setBookmarks((prev) => {
      if (prev.some((b) => b.url === article.url)) return prev;
      return [...prev, article];
    });
  }, []);

  const removeBookmark = useCallback((url: string) => {
    setBookmarks((prev) => prev.filter((b) => b.url !== url));
  }, []);

  const isBookmarked = useCallback((url: string) => bookmarks.some((b) => b.url === url), [bookmarks]);

  // ✅ Return only context provider — NO raw text or view elements here
  return (
    <BookmarkContext.Provider value={{ bookmarks, addBookmark, removeBookmark, isBookmarked }}>
      {children}
    </BookmarkContext.Provider>
  );
};

export const useBookmarks = () => {
  const context = useContext(BookmarkContext);
  if (!context) {
    throw new Error("useBookmarks must be used within a BookmarkProvider");
  }
  return context;
};
