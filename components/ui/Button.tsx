import { Colors } from '@/constants/Colors';
import { MaterialIcons } from '@expo/vector-icons';
import { styled } from 'styled-components/native';

interface ButtonProps {
  content: string;
  icon_name?: keyof typeof MaterialIcons.glyphMap;
  backgroundColor?: string;
  textColor?: string;
  borderColor?: string;
  onPress?: () => void;
  fullWidth?: boolean; // Nueva prop para controlar el ancho
};

interface ContainerProps {
  backgroundColor: string;
  borderColor: string;
  fullWidth?: boolean;
}

interface TextProps {
  textColor: string;
}

export const Button = ({
  content,
  icon_name,
  backgroundColor = Colors.primary,
  textColor = '#FFFFFF',
  borderColor = Colors.primary,
  onPress,
  fullWidth = true
}: ButtonProps) => {
  return (
    <Container
      backgroundColor={backgroundColor}
      borderColor={borderColor}
      onPress={onPress}
      fullWidth={fullWidth}
    >
      {icon_name && <MaterialIcons name={icon_name} size={24} color={textColor} />}
      <Text textColor={textColor}>{content}</Text>
    </Container>
  );
}

const Container = styled.TouchableOpacity<ContainerProps>`
  height: 50px;
  align-items: center;
  justify-content: center;
  flex-direction: row;
  padding: 10px 20px;
  border-radius: 5px;
  background-color: ${(props) => props.backgroundColor};
  border: 1px solid ${(props) => props.borderColor};
  ${(props) => props.fullWidth ? 'width: 100%;' : 'align-self: flex-start;'}
`;

const Text = styled.Text<TextProps>`
  font-size: 16px; /* Reducido para mejor apariencia */
  font-weight: bold;
  color: ${(props) => props.textColor};
  margin-left: ${(props) => props.children ? '8px' : '0px'};
`;