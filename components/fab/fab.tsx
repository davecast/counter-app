import { View, Text, StyleSheet, Pressable } from 'react-native'
import React from 'react'

interface Props {
  label: string;
  onPress: () => void;
  onLongPress?: () => void;
  position?: 'topLeft' | 'topRight' | 'bottomLeft' | 'bottomRight';
}

export default function Fab({ label, onPress, onLongPress, position = 'bottomRight' }: Props) {
  return (
    <Pressable 
      style={({ pressed }) => [styles.floatingButton, styles[position], pressed && styles.floatingButtonPressed]} 
      onPress={onPress} 
      onLongPress={onLongPress}
    >
      <Text style={styles.floatingButtonText}>{label}</Text>
    </Pressable>
  )
}


const styles = StyleSheet.create({
  floatingButton: {
    position: 'absolute',
    backgroundColor: '#65558F',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4  ,
    elevation: 3,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    opacity: 1,
  },
  floatingButtonPressed: {
    opacity: 0.6,
  },
  floatingButtonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  topLeft: {
    top: 60,
    left: 40,
  },
  topRight: {
    top: 60,
    right: 40,
  },
  bottomLeft: {
    bottom: 60,
    left: 40,
  },
  bottomRight: {
    bottom: 60,
    right: 40,
  },
});
