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
  fullWidth?: boolean;
  withPadding?: boolean;
  disabled?: boolean;
};

export const Button = ({
  content,
  icon_name,
  backgroundColor = Colors.primary,
  textColor = '#FFFFFF',
  borderColor = Colors.primary,
  onPress,
  fullWidth = true,
  withPadding = true,
  disabled = false
}: ButtonProps) => {
  return (
    <Container
      backgroundColor={disabled ? '#ccc' : backgroundColor}
      borderColor={disabled ? '#999' : borderColor}
      onPress={onPress}
      fullWidth={fullWidth}
      withPadding={withPadding}
      disabled={disabled}
      activeOpacity={0.7}
    >
      {icon_name && (
        <MaterialIcons
          name={icon_name}
          size={24}
          color={disabled ? '#999' : textColor}
        />
      )}
      <ButtonText
        textColor={disabled ? '#999' : textColor}
        hasIcon={!!icon_name}
      >
        {content}
      </ButtonText>
    </Container>
  );
}

const Container = styled.TouchableOpacity<{
  backgroundColor: string;
  borderColor: string;
  fullWidth?: boolean;
  withPadding?: boolean;
}>`
  height: 50px;
  align-items: center;
  justify-content: center;
  flex-direction: row;
  padding: ${(props) => props.withPadding ? '10px 20px' : '0px'};
  border-radius: 5px;
  background-color: ${(props) => props.backgroundColor};
  border: 1px solid ${(props) => props.borderColor};
  ${(props) => props.fullWidth ? 'width: 100%;' : 'align-self: flex-start;'}
  opacity: ${(props) => props.disabled ? 0.6 : 1};
`;

const ButtonText = styled.Text<{
  textColor: string;
  hasIcon: boolean;
}>`
  font-size: 16px;
  font-weight: bold;
  color: ${(props) => props.textColor};
  margin-left: ${(props) => props.hasIcon ? '8px' : '0px'};
`;