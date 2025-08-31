import { styled } from 'styled-components/native';
import { Colors } from '@/constants/Colors';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { JSX, useState } from 'react';
import { Inicio } from '@/components/Inicio';
import { Estadisticas } from '@/components/Estadisticas';

export default function Index() {
  const opciones: {
    name: string;
    icon_name: keyof typeof import('@expo/vector-icons').MaterialIcons.glyphMap;
    component: JSX.Element;
  }[] = [
      {
        name: 'Inicio',
        icon_name: 'home',
        component: <Inicio />
      },
      {
        name: 'Estadisticas',
        icon_name: 'insert-chart',
        component: <Estadisticas />
      }
    ];

  const [Pantalla, setPantalla] = useState<JSX.Element>(<Inicio />);

  return (
    <Container>
      <Header opciones={opciones} setPantalla={setPantalla} />
      <ContentContainer>
        {Pantalla}
      </ContentContainer>
      <Footer />
    </Container>
  );
};

const Container = styled.View`
  flex: 1;
  background-color: ${Colors.background};
`;

const ContentContainer = styled.View`
  flex: 1;
  width: 100%;
`;