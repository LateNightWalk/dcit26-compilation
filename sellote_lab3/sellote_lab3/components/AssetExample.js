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
} from 'react-native';

export default function App() {
  const [enteredItem, setEnteredItem] = useState('');
  const [itemList, setItemList] = useState([]);

  const itemInputHandler = (enteredText) => {
    setEnteredItem(enteredText);
  };

  const addItemHandler = () => {
    if (enteredItem.trim().length === 0) {
      return;
    }

    setItemList((currentItems) => [
      ...currentItems,
      { id: Math.random().toString(), value: enteredItem },
    ]);

    setEnteredItem('');
  };

  return (
    <View style={styles.screen}>
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Enter Item"
          style={styles.input}
          onChangeText={itemInputHandler}
          value={enteredItem}
        />
        <Button title="ADD" onPress={addItemHandler} color="#4A90E2" />
      </View>

      <FlatList
        data={itemList}
        keyExtractor={(item) => item.id}
        renderItem={(itemData) => (
          <View style={styles.listItem}>
            <Text style={styles.listItemText}>{itemData.item.value}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    // Properly clears the status bar on both Android and iOS
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 16 : 50,
    paddingHorizontal: 20,
    backgroundColor: '#F5F7FA',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 10, // Clean spacing between TextInput and Button
  },
  input: {
    flex: 1, // Dynamically fills remaining width so the Button never overflows
    borderColor: '#CCCCCC',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#FFFFFF',
    fontSize: 16,
  },
  listItem: {
    padding: 14,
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
    fontSize: 16,
    fontWeight: '500',
  },
});
