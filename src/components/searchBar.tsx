import React from 'react';
import { StyleSheet, View, Image } from 'react-native';
import { Searchbar, useTheme } from 'react-native-paper';
import icons from '../assets/icons';

interface SearchBarProps {
  query: string;
  setQuery: (text: string) => void;
  placeholder?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({
  query,
  setQuery,
  placeholder = 'Search for news...',
}) => {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder={placeholder}
        value={query}
        onChangeText={setQuery}
        icon={() => (
          <Image
            source={{ uri: icons.search }}
            style={{ width: 18, height: 18, tintColor: colors.primary }}
          />
        )}
        inputStyle={{ color: colors.onSurface }}
        placeholderTextColor={colors.onSurfaceVariant}
        style={[
          styles.searchbar,
          {
            backgroundColor: colors.surface,
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    marginTop: 20,
    marginBottom: 10,
  },
  searchbar: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#000',
    elevation: 2,
  },
});

export default SearchBar;
