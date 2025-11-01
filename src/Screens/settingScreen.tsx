import React, { useState, useEffect } from "react";
import {
  View,
  ScrollView,
  StyleSheet,
  Alert,
  Linking,
  TouchableOpacity,
} from "react-native";
import {
  Text,
  List,
  Divider,
  useTheme,
  Switch,
  RadioButton,
  Portal,
  Modal,
  Button,
} from "react-native-paper";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Add this prop interface if you need to pass theme toggle to parent
interface SettingsProps {
  onThemeChange?: (isDark: boolean) => void;
}

const Settings: React.FC<SettingsProps> = ({ onThemeChange }) => {
  const theme = useTheme();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [textSize, setTextSize] = useState("medium");
  const [defaultCategory, setDefaultCategory] = useState("general");
  const [region, setRegion] = useState("us");
  const [language, setLanguage] = useState("en");
  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState("");

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const settings = await AsyncStorage.getItem("newsAppSettings");
      if (settings) {
        const parsed = JSON.parse(settings);
        setIsDarkMode(parsed.isDarkMode || false);
        setTextSize(parsed.textSize || "medium");
        setDefaultCategory(parsed.defaultCategory || "general");
        setRegion(parsed.region || "us");
        setLanguage(parsed.language || "en");
      }
    } catch (error) {
      console.error("Failed to load settings:", error);
      Alert.alert("Error", "Failed to load settings");
    }
  };

  const saveSettings = async (key: string, value: any) => {
    try {
      const settings = await AsyncStorage.getItem("newsAppSettings");
      const parsed = settings ? JSON.parse(settings) : {};
      const newSettings = { ...parsed, [key]: value };
      await AsyncStorage.setItem("newsAppSettings", JSON.stringify(newSettings));
    } catch (error) {
      console.error("Failed to save settings:", error);
      Alert.alert("Error", "Failed to save settings");
    }
  };

  const handleModalOpen = (type: string) => {
    setModalType(type);
    setModalVisible(true);
  };

  const handleSelect = (key: string, value: any) => {
    const settingsKey = key === "category" ? "defaultCategory" : key;
    
    switch (key) {
      case "textSize":
        setTextSize(value);
        break;
      case "category":
        setDefaultCategory(value);
        break;
      case "region":
        setRegion(value);
        break;
      case "language":
        setLanguage(value);
        break;
    }
    
    saveSettings(settingsKey, value);
    setModalVisible(false);
  };

  const handleDarkModeToggle = (value: boolean) => {
    setIsDarkMode(value);
    saveSettings("isDarkMode", value);
    
    // Call parent callback if provided
    if (onThemeChange) {
      onThemeChange(value);
    }
  };

  const getCurrentValue = () => {
    switch (modalType) {
      case "textSize":
        return textSize;
      case "category":
        return defaultCategory;
      case "region":
        return region;
      case "language":
        return language;
      default:
        return "";
    }
  };

  const renderModalContent = () => {
    let options: { value: string; label: string }[] = [];

    switch (modalType) {
      case "textSize":
        options = [
          { value: "small", label: "Small" },
          { value: "medium", label: "Medium" },
          { value: "large", label: "Large" },
        ];
        break;
      case "category":
        options = [
          { value: "general", label: "General" },
          { value: "technology", label: "Technology" },
          { value: "business", label: "Business" },
          { value: "sports", label: "Sports" },
          { value: "health", label: "Health" },
          { value: "science", label: "Science" },
          { value: "entertainment", label: "Entertainment" },
        ];
        break;
      case "region":
        options = [
          { value: "us", label: "United States" },
          { value: "in", label: "India" },
          { value: "gb", label: "United Kingdom" },
          { value: "ca", label: "Canada" },
          { value: "au", label: "Australia" },
        ];
        break;
      case "language":
        options = [
          { value: "en", label: "English" },
          { value: "hi", label: "Hindi" },
          { value: "fr", label: "French" },
          { value: "es", label: "Spanish" },
        ];
        break;
      default:
        return null;
    }

    const currentValue = getCurrentValue();

    return (
      <View style={styles.modal}>
        <Text style={styles.modalTitle}>
          Select {modalType.charAt(0).toUpperCase() + modalType.slice(1)}
        </Text>
        <RadioButton.Group
          onValueChange={(value) => handleSelect(modalType, value)}
          value={currentValue}
        >
          {options.map((option) => (
            <RadioButton.Item
              key={option.value}
              label={option.label}
              value={option.value}
              style={styles.radioItem}
            />
          ))}
        </RadioButton.Group>
        <Button mode="outlined" onPress={() => setModalVisible(false)} style={styles.closeButton}>
          Close
        </Button>
      </View>
    );
  };

  const handleLinkPress = (url: string) => {
    Linking.openURL(url).catch(() =>
      Alert.alert("Error", "Unable to open link")
    );
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    section: {
      marginTop: 16,
    },
    sectionTitle: {
      paddingHorizontal: 16,
      paddingVertical: 8,
      fontSize: 14,
      color: theme.colors.primary,
      fontWeight: "600",
    },
    modal: {
      backgroundColor: theme.colors.surface,
      margin: 20,
      borderRadius: 8,
      padding: 16,
      maxHeight: '80%',
    },
    modalTitle: {
      fontSize: 18,
      fontWeight: "bold",
      marginBottom: 16,
      color: theme.colors.onSurface,
    },
    radioItem: {
      paddingVertical: 4,
    },
    closeButton: {
      marginTop: 16,
    },
  });

  return (
    <>
      <ScrollView style={styles.container}>
        {/* 🔹 Appearance */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>APPEARANCE</Text>
          <List.Item
            title="Dark Mode"
            right={() => (
              <Switch
                value={isDarkMode}
                onValueChange={handleDarkModeToggle}
              />
            )}
          />
          <Divider />
          <List.Item
            title="Text Size"
            description={textSize.charAt(0).toUpperCase() + textSize.slice(1)}
            onPress={() => handleModalOpen("textSize")}
          />
        </View>

        {/* 🔹 News Preferences */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>NEWS PREFERENCES</Text>
          <List.Item
            title="Default Category"
            description={defaultCategory.charAt(0).toUpperCase() + defaultCategory.slice(1)}
            onPress={() => handleModalOpen("category")}
          />
          <Divider />
          <List.Item
            title="Region"
            description={region.toUpperCase()}
            onPress={() => handleModalOpen("region")}
          />
          <Divider />
          <List.Item
            title="Language"
            description={language.toUpperCase()}
            onPress={() => handleModalOpen("language")}
          />
        </View>

        {/* 🔹 About */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>ABOUT</Text>
          <List.Item title="App Version" description="1.0.0" />
          <Divider />
          <TouchableOpacity
            onPress={() => handleLinkPress("https://example.com/terms")}
          >
            <List.Item title="Terms of Service" />
          </TouchableOpacity>
          <Divider />
          <TouchableOpacity
            onPress={() => handleLinkPress("https://example.com/privacy")}
          >
            <List.Item title="Privacy Policy" />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* 🔹 Modal */}
      <Portal>
        <Modal
          visible={modalVisible}
          onDismiss={() => setModalVisible(false)}
          contentContainerStyle={{ backgroundColor: "transparent" }}
        >
          {renderModalContent()}
        </Modal>
      </Portal>
    </>
  );
};

export default Settings;