import { styled } from 'styled-components/native';
import { Colors } from '@/constants/Colors';
import { StatusBar } from 'expo-status-bar';
import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { JSX, useState } from 'react';

type HeaderProps = {
  setPantalla: (component: JSX.Element) => void;
  opciones: {
    name: string;
    icon_name: keyof typeof MaterialIcons.glyphMap;
    component: JSX.Element;
  }[];
};

export const Header = ({ setPantalla, opciones }: HeaderProps) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handlePress = (component: JSX.Element) => {
    setPantalla(component);
    setMenuOpen(false);
  };

  return (
    <Container edges={['top']}>
      <StatusBar style='light' />
      <Title>ApiControl</Title>
      <MenuButton
        onPress={() => { setMenuOpen(!menuOpen); }}
        activeOpacity={0.7}
        accessibilityLabel="Abrir menú"
        accessibilityRole="button"
      >
        <MaterialIcons name='view-headline' size={30} color={"#fff"} />
      </MenuButton>
      {menuOpen ?
        <MenuContainer>
          {opciones.map((opcion) => (
            <MenuItem key={opcion.name} onPress={() => handlePress(opcion.component)}>
              <MaterialIcons name={opcion.icon_name} size={30} color={"#fff"} />
              <TextIcon>{opcion.name}</TextIcon>
            </MenuItem>
          ))}
        </MenuContainer> : null}
    </Container>
  );
}

const Container = styled(SafeAreaView)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  min-height: 80px;
  background-color: ${Colors.primary};
  padding-horizontal: 20px;
`;

const Title = styled.Text`
  font-size: 20px;
  font-weight: bold;
  color: #fff;
`;

const MenuButton = styled.TouchableOpacity`
  padding: 10px;
  border-radius: 5px;
`;

const MenuContainer = styled.View`
  position: absolute;
  top: 80px;
  right: 0;
  width: 200px;
  background-color: ${Colors.primary};
  border-radius: 5px;
  shadow-color: #000;
  shadow-offset: 0px 2px;
  shadow-opacity: 0.25;
  shadow-radius: 3.84px;
  elevation: 5;
  z-index: 1000;
  padding: 10px;
`;

const MenuItem = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  justify-content: flex-start;
  padding: 10px;
  gap: 10px;
`;

const TextIcon = styled.Text`
  color: #fff;
  font-size: 16px;
`;