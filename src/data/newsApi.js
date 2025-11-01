// src/api/newsApi.ts
import axios from 'axios';

const API_KEY = '10bb170e16cb4ceaa4d0f69e4d9bf2f4';
const BASE_URL = 'https://newsapi.org/v2';

/**
 * Fetch top headlines by country and category
 * @param category - e.g. 'business', 'sports', 'technology'
 */
export const fetchTopHeadlines = async (category = 'general') => {
  try {
    console.log('Fetching headlines for category:', category);
    
    // First try with country filter
    let response = await axios.get(`${BASE_URL}/top-headlines`, {
      params: {
        country: 'in',
        category,
        apiKey: API_KEY,
      },
    });
    
    console.log('API Response (with country):', response.data);
    
    // If no results, try without country filter but with language
    if (!response.data.articles || response.data.articles.length === 0) {
      console.log('No results with country filter, trying global...');
      response = await axios.get(`${BASE_URL}/top-headlines`, {
        params: {
          category,
          language: 'en',
          apiKey: API_KEY,
        },
      });
      console.log('API Response (global):', response.data);
    }
    
    // If still no results, try a general search for the category
    if (!response.data.articles || response.data.articles.length === 0) {
      console.log('No results with category, trying general search...');
      response = await axios.get(`${BASE_URL}/everything`, {
        params: {
          q: category,
          sortBy: 'publishedAt',
          language: 'en',
          apiKey: API_KEY,
        },
      });
      console.log('API Response (search):', response.data);
    }
    
    return response.data.articles || [];
  } catch (error) {
    console.error('Error fetching top headlines:', {
      message: error.message,
      response: error.response?.data,
      status: error.response?.status,
    });
    return [];
  }
};

/**
 * Fetch news articles based on a search query
 * @param query - e.g. 'Tesla', 'Elections'
 */
export const fetchNewsByQuery = async (query) => {
  try {
    const response = await axios.get(`${BASE_URL}/everything`, {
      params: {
        q: query,
        sortBy: 'publishedAt',
        language: 'en',
        apiKey: API_KEY,
      },
    });
    return response.data.articles || [];
  } catch (error) {
    console.error('Error fetching news by query:', error);
    return [];
  }
};

/**
 * Fetch trending headlines (no category filter)
 */
export const fetchTrendingHeadlines = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/top-headlines`, {
      params: {
        country: 'in',
        apiKey: API_KEY,
      },
    });
    return response.data.articles;
  } catch (error) {
    console.error('Error fetching trending headlines:', error);
    return [];
  }
};
