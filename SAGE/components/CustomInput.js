// components/CustomInput.js
import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; // Se estiver usando Expo

export const CustomInput = ({ icon, placeholder, secureTextEntry, ...props }) => (
  <View style={styles.container}>
    <Ionicons name={icon} size={20} color="#000" style={styles.icon} />
    <TextInput 
      style={styles.input} 
      placeholder={placeholder} 
      placeholderTextColor="#555"
      secureTextEntry={secureTextEntry}
      {...props}
    />
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 15,
    marginVertical: 8,
    paddingHorizontal: 15,
    height: 55,
    width: '100%',
  },
  icon: { marginRight: 10 },
  input: { flex: 1, fontSize: 16 },
});