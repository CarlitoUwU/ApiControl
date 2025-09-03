import { styled } from 'styled-components/native';
import { Colors } from '@/constants/Colors';

export const Footer = () => {
  return (
    <Container>
      <Text>ApiControl © 2025 - Gestion de Colmenas</Text>
    </Container>
  );
}

const Container = styled.View`
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 40px;
  background-color: ${Colors.footer};
`;

const Text = styled.Text`
  font-size: 15px;
  color: #fff;
`;
