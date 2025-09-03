import { styled } from 'styled-components/native';
import { Colors } from '@/constants/Colors';
import { MaterialIcons } from '@expo/vector-icons';

interface Colmena {
  id: string;
  name: string;
  ubicacion: string;
  estado: string;
  ultimaRevision: string;
  saludReina: string;
  poblacion: string;
  produccionMiel: number;
}

interface TarjetaColmenaProps {
  colmena: Colmena;
}

export const TarjetaColmena = ({ colmena }: TarjetaColmenaProps) => {
  return (
    <Container>
      <Header>
        <HeaderContent>
          <MaterialIcons name="hive" size={24} color="#fff" />
          <Title>{colmena.name}</Title>
        </HeaderContent>
        <LocationContainer>
          <MaterialIcons name="location-on" size={16} color="#fff" />
          <LocationText>{colmena.ubicacion}</LocationText>
        </LocationContainer>
      </Header>

      <Content>
        {/* Primera fila: Estado y Última revisión */}
        <Row>
          <InfoCard style={{ flex: 1, marginRight: 6 }}>
            <Label>Estado</Label>
            <Value estado={colmena.estado}>{colmena.estado}</Value>
          </InfoCard>

          <InfoCard style={{ flex: 1, marginLeft: 6 }}>
            <Label>Última revisión</Label>
            <ValueNormal>{colmena.ultimaRevision}</ValueNormal>
          </InfoCard>
        </Row>

        {/* Segunda fila: Salud reina y Población */}
        <Row>
          <InfoCard style={{ flex: 1, marginRight: 6 }}>
            <Label>Salud reina</Label>
            <ValueNormal>{colmena.saludReina}</ValueNormal>
          </InfoCard>

          <InfoCard style={{ flex: 1, marginLeft: 6 }}>
            <Label>Población</Label>
            <ValueNormal>{colmena.poblacion}</ValueNormal>
          </InfoCard>
        </Row>

        {/* Tercera fila: Producción de miel (ocupa toda la fila) */}
        <InfoCard >
          <Label>Producción de miel</Label>
          <ValueNormal>{colmena.produccionMiel} kg</ValueNormal>
        </InfoCard>
      </Content>
    </Container>
  );
};

// Estilos
const Container = styled.View`
width: 100%;
  background-color: #fff;
  border-radius: 8px;
  shadow-color: #000;
  shadow-offset: 0px 2px;
  shadow-opacity: 0.1;
  shadow-radius: 3px;
  elevation: 3;
  margin-bottom: 16px;
  border: 1px solid ${Colors.amber200};
  overflow: hidden;
`;

const Header = styled.View`
  background-color: ${Colors.amber500};
  padding: 16px;
`;

const HeaderContent = styled.View`
  flex-direction: row;
  align-items: center;
  margin-bottom: 8px;
`;

const Title = styled.Text`
  font-size: 20px;
  font-weight: bold;
  color: #fff;
  margin-left: 8px;
`;

const LocationContainer = styled.View`
  flex-direction: row;
  align-items: center;
`;

const LocationText = styled.Text`
  font-size: 14px;
  color: #fff;
  margin-left: 4px;
`;

const Content = styled.View`
  padding: 16px;
`;

const Row = styled.View`
  flex-direction: row;
  justify-content: space-between;
  margin-bottom: 12px;
`;

const InfoCard = styled.View`
  background-color: ${Colors.amber50};
  padding: 12px;
  border-radius: 8px;
`;

const Label = styled.Text`
  font-size: 14px;
  color: ${Colors.amber800};
  font-weight: 500;
  margin-bottom: 4px;
`;

const Value = styled.Text<{ estado: string }>`
  font-size: 16px;
  font-weight: bold;
  color: ${props => props.estado === 'Activa' ? Colors.green600 : Colors.red600};
`;

const ValueNormal = styled.Text`
  font-size: 16px;
  font-weight: bold;
  color: ${Colors.gray700};
`;