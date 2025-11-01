import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Chip, useTheme } from 'react-native-paper';

interface CategoryProps {
  selected: string;
  onSelect: (category: string) => void;
}

const categories = [
  'general',
  'business',
  'entertainment',
  'health',
  'science',
  'sports',
  'technology',
];

const Category: React.FC<CategoryProps> = ({ selected, onSelect }) => {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        {categories.map((cat) => {
          const isSelected = cat === selected;
          return (
            <Chip
              key={cat}
              mode={isSelected ? 'flat' : 'outlined'}
              selected={isSelected}
              onPress={() => onSelect(cat)}
              style={[
                styles.chip,
                {
                  backgroundColor: isSelected
                    ? colors.primary
                    : colors.elevation?.level1 || colors.surface,
                  borderColor: colors.primary,
                },
              ]}
              textStyle={{
                color: isSelected ? colors.onPrimary : colors.onSurfaceVariant,
                fontWeight: isSelected ? '700' : '500',
                textTransform: 'capitalize',
              }}
            >
              {cat}
            </Chip>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
    marginTop: 10,
  },
  scrollContainer: {
    paddingHorizontal: 10,
  },
  chip: {
    marginRight: 8,
    borderRadius: 20,
  },
});

export default Category;
