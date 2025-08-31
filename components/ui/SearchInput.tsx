import { View, TextInput } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useState } from 'react';

interface SearchInputProps {

  onChangeText: (text: string) => void;
}

export const SearchInput = ({ onChangeText }: SearchInputProps) => {


  return (
    <View style={{ position: 'relative', width: '100%', marginVertical: 10, height: 50 }}>
      <TextInput
        placeholder="Buscar por ID o ubicación..."
        onChangeText={onChangeText}
        style={{
          width: '100%',
          padding: 12,
          borderWidth: 2,
          borderColor: '#fbbf24',
          borderRadius: 8,
          paddingLeft: 40,
        }}
        placeholderTextColor="#9ca3af"
      />
      <View style={{ position: 'absolute', left: 12, top: 14 }}>
        <MaterialIcons name='search' size={18} color="#fbbf24" />
      </View>
    </View>
  );
};