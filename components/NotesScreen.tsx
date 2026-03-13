import React, { useState } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet } from 'react-native';
import { useAuth } from './AuthContext';
import { Note } from './types';

const NotesScreen = () => {
  const { notes, addNote, deleteNote } = useAuth();
  const [text, setText] = useState('');

  const renderItem = ({ item }: { item: Note }) => (
    <View style={styles.noteRow}>
      <Text style={styles.noteText}>{item.text}</Text>
      <Button title="Del" color="#d9534f" onPress={() => deleteNote(item.id)} />
    </View>
  );

  const add = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    addNote(trimmed);
    setText('');
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="New note"
        value={text}
        onChangeText={setText}
        onSubmitEditing={add}
      />
      <Button title="Add" onPress={add} />
      <FlatList
        data={notes}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={styles.empty}>No notes</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 8, borderRadius: 4, marginBottom: 8 },
  noteRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderColor: '#eee' },
  noteText: { flex: 1 },
  empty: { textAlign: 'center', marginTop: 20, color: '#888' },
});

export default NotesScreen;
