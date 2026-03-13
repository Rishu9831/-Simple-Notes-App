import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

export type Tab = 'Notes' | 'Profile';

interface Props {
  current: Tab;
  onChange: (tab: Tab) => void;
}

const TabBar: React.FC<Props> = ({ current, onChange }) => {
  const tabs: Tab[] = ['Notes', 'Profile'];
  return (
    <View style={styles.container}>
      {tabs.map(tab => (
        <TouchableOpacity
          key={tab}
          style={[styles.tab, current === tab && styles.active]}
          onPress={() => onChange(tab)}
        >
          <Text style={current === tab ? styles.activeText : styles.text}>{tab}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: 'row', borderBottomWidth: 1, borderColor: '#ccc' },
  tab: { flex: 1, padding: 12, alignItems: 'center' },
  text: { color: '#555' },
  active: { borderBottomWidth: 2, borderColor: '#000' },
  activeText: { color: '#000', fontWeight: '600' },
});

export default TabBar;
