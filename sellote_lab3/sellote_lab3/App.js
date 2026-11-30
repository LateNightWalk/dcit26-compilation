import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Button,
  FlatList,
  Platform,
  StatusBar,
  KeyboardAvoidingView,
  useWindowDimensions,
} from 'react-native';

export default function App() {
  const [enteredItem, setEnteredItem] = useState('');
  const [itemList, setItemList] = useState([]);

  // Dynamically updates whenever screen size or orientation changes
  const { width, height } = useWindowDimensions();
  const isSmallScreen = width < 360;

  const itemInputHandler = (enteredText) => {
    setEnteredItem(enteredText);
  };

  const addItemHandler = () => {
    if (enteredItem.trim().length === 0) {
      return;
    }

    setItemList((currentItems) => [
      ...currentItems,
      { id: Math.random().toString(), value: enteredItem.trim() },
    ]);

    setEnteredItem('');
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View
        style={[
          styles.container,
          {
            paddingHorizontal: width * 0.05, // 5% responsive horizontal margin
            paddingTop:
              Platform.OS === 'android'
                ? (StatusBar.currentHeight || 24) + 16
                : height * 0.07, // Clears iOS notch & Dynamic Island
          },
        ]}
      >
        {/* Responsive Input Row */}
        <View style={styles.inputContainer}>
          <TextInput
            placeholder="Enter Item"
            placeholderTextColor="#888888"
            style={[
              styles.input,
              { fontSize: isSmallScreen ? 14 : 16 },
            ]}
            onChangeText={itemInputHandler}
            value={enteredItem}
            returnKeyType="done"
            onSubmitEditing={addItemHandler}
          />
          <View style={styles.buttonWrapper}>
            <Button title="ADD" onPress={addItemHandler} color="#4A90E2" />
          </View>
        </View>

        {/* Responsive Scrollable List */}
        <FlatList
          data={itemList}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          renderItem={(itemData) => (
            <View style={styles.listItem}>
              <Text
                style={[
                  styles.listItemText,
                  { fontSize: isSmallScreen ? 14 : 16 },
                ]}
              >
                {itemData.item.value}
              </Text>
            </View>
          )}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  container: {
    flex: 1,
    width: '100%',
    maxWidth: 600, // Keeps layout centered and readable on tablets/landscape
    alignSelf: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    width: '100%',
  },
  input: {
    flex: 1, // Takes up all remaining space next to the button
    minWidth: 0, // Prevents TextInput from overflowing flex container on Android/iOS
    borderColor: '#CCCCCC',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: Platform.OS === 'ios' ? 12 : 8,
    backgroundColor: '#FFFFFF',
    color: '#222222',
    marginRight: 10, // Replaced 'gap' for compatibility with older Expo/React Native versions
  },
  buttonWrapper: {
    flexShrink: 0, // Ensures the ADD button never gets squished or cut off
    borderRadius: 8,
    overflow: 'hidden',
  },
  listContent: {
    paddingBottom: 24,
  },
  listItem: {
    width: '100%',
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginVertical: 6,
    backgroundColor: '#6C757D',
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.5,
  },
  listItemText: {
    color: '#FFFFFF',
    fontWeight: '500',
    flexWrap: 'wrap', // Prevents long text from overflowing horizontally
  },
});
