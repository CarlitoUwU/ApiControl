import { styled } from 'styled-components/native';
import { Colors } from '@/constants/Colors';
import { MaterialIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { Button } from './ui/Button';

interface Registro {
  fecha: string;
  estado: string;
  cantidadAbejas: string;
  saludReina: string;
  enfermedades: string;
  produccionMiel: string;
  observaciones?: string;
}

interface Colmena {
  id: string;
  ubicacion: string;
}

interface HistorialRegistrosProps {
  colmena: Colmena;
  colmenaRegistros: Registro[];
  onNuevoRegistro: () => void;
  onVolver: () => void;
}

export const HistorialRegistros = ({
  colmena,
  colmenaRegistros,
  onNuevoRegistro,
  onVolver
}: HistorialRegistrosProps) => {
  const [selectedRecord, setSelectedRecord] = useState<Registro | null>(null);

  if (selectedRecord) {
    return (
      <DetalleRegistro
        registro={selectedRecord}
        onVolver={() => setSelectedRecord(null)}
      />
    );
  }

  return (
    <Container>
      <BackButton onPress={onVolver}>
        <MaterialIcons name="arrow-back" size={18} color={Colors.amber700} />
        <BackText>Volver a detalles</BackText>
      </BackButton>

      <Card>
        <Header>
          <Title>Historial de registros</Title>
          <Subtitle>{colmena.id} - {colmena.ubicacion}</Subtitle>
        </Header>

        {colmenaRegistros.length === 0 ? (
          <EmptyState>
            <MaterialIcons name="assignment" size={48} color={Colors.amber300} />
            <EmptyText>No hay registros para esta colmena</EmptyText>
            <Button
              content="Crear primer registro"
              onPress={onNuevoRegistro}
              backgroundColor={Colors.amber500}
              textColor="#fff"
            />
          </EmptyState>
        ) : (
          <RegistroList>
            {colmenaRegistros.map((registro, index) => (
              <RegistroItem key={index} onPress={() => setSelectedRecord(registro)}>
                <RegistroHeader>
                  <Fecha>{registro.fecha}</Fecha>
                  <EstadoBadge estado={registro.estado}>
                    {registro.estado}
                  </EstadoBadge>
                </RegistroHeader>
                <Detalle>
                  Prod. miel: {registro.produccionMiel} kg
                </Detalle>
                {registro.enfermedades !== 'Ninguna' && (
                  <AlertaEnfermedad>
                    <MaterialIcons name="warning" size={14} color={Colors.red600} />
                    <AlertaText>{registro.enfermedades}</AlertaText>
                  </AlertaEnfermedad>
                )}
              </RegistroItem>
            ))}
          </RegistroList>
        )}
      </Card>
    </Container>
  );
};

// Componente para mostrar el detalle de un registro
const DetalleRegistro = ({ registro, onVolver }: { registro: Registro; onVolver: () => void }) => {
  return (
    <Container>
      <BackButton onPress={onVolver}>
        <MaterialIcons name="arrow-back" size={16} color={Colors.amber700} />
        <BackText>Volver a la lista</BackText>
      </BackButton>

      <Card>
        <Header>
          <Title>Registro del {registro.fecha}</Title>
        </Header>

        <Content>
          <Grid>
            <InfoCard>
              <Label>Estado</Label>
              <Value estado={registro.estado}>{registro.estado}</Value>
            </InfoCard>

            <InfoCard>
              <Label>Cantidad de abejas</Label>
              <ValueNormal>{registro.cantidadAbejas}</ValueNormal>
            </InfoCard>

            <InfoCard>
              <Label>Salud reina</Label>
              <ValueNormal>{registro.saludReina}</ValueNormal>
            </InfoCard>

            <InfoCard>
              <Label>Enfermedades</Label>
              <ValueNormal>{registro.enfermedades}</ValueNormal>
            </InfoCard>
          </Grid>

          <InfoCard>
            <Label>Producción de miel</Label>
            <ValueNormal>{registro.produccionMiel} kg</ValueNormal>
          </InfoCard>

          {registro.observaciones && (
            <ObservacionesCard>
              <Label>Observaciones</Label>
              <ObservacionesText>{registro.observaciones}</ObservacionesText>
            </ObservacionesCard>
          )}
        </Content>
      </Card>
    </Container>
  );
};

// Estilos
const Container = styled.View`
  flex: 1;
  background-color: ${Colors.background};
  padding: 16px;
`;

const BackButton = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  margin-bottom: 16px;
  padding: 8px 0;
`;

const BackText = styled.Text`
  color: ${Colors.amber700};
  font-size: 16px;
  margin-left: 4px;
`;

const Card = styled.View`
  background-color: #fff;
  border-radius: 8px;
  shadow-color: #000;
  shadow-offset: 0px 2px;
  shadow-opacity: 0.1;
  shadow-radius: 3px;
  elevation: 3;
  border: 1px solid ${Colors.amber200};
  overflow: hidden;
`;

const Header = styled.View`
  background-color: ${Colors.amber500};
  padding: 16px;
`;

const Title = styled.Text`
  font-size: 20px;
  font-weight: bold;
  color: #fff;
  margin-bottom: 4px;
`;

const Subtitle = styled.Text`
  font-size: 14px;
  color: #fff;
`;

const EmptyState = styled.View`
  padding: 32px;
  align-items: center;
  justify-content: center;
`;

const EmptyText = styled.Text`
  color: ${Colors.gray500};
  margin: 16px 0;
  text-align: center;
  font-size: 16px;
`;

const RegistroList = styled.ScrollView`
  max-height: 400px;
`;

const RegistroItem = styled.TouchableOpacity`
  padding: 16px;
  border-bottom-width: 1px;
  border-bottom-color: ${Colors.amber100};
  background-color: #fff;
`;

const RegistroHeader = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
`;

const Fecha = styled.Text`
  font-size: 16px;
  font-weight: 500;
  color: ${Colors.amber800};
`;

const EstadoBadge = styled.Text<{ estado: string }>`
  font-size: 12px;
  padding: 4px 8px;
  border-radius: 12px;
  background-color: ${props =>
    props.estado === 'Activa' ? Colors.green100 : Colors.red100};
  color: ${props =>
    props.estado === 'Activa' ? Colors.green800 : Colors.red800};
`;

const Detalle = styled.Text`
  font-size: 14px;
  color: ${Colors.gray600};
  margin-bottom: 4px;
`;

const AlertaEnfermedad = styled.View`
  flex-direction: row;
  align-items: center;
  margin-top: 4px;
`;

const AlertaText = styled.Text`
  font-size: 12px;
  color: ${Colors.red600};
  margin-left: 4px;
`;

// Estilos para el detalle del registro
const Content = styled.View`
  padding: 16px;
`;

const Grid = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: space-between;
  margin-bottom: 12px;
  gap: 8px;
`;

const InfoCard = styled.View`
  background-color: ${Colors.amber50};
  padding: 12px;
  border-radius: 8px;
  min-width: 48%;
  flex: 1;
  margin: 2px;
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
  color: ${props =>
    props.estado === 'Activa' ? Colors.green600 : Colors.red600};
`;

const ValueNormal = styled.Text`
  font-size: 16px;
  font-weight: bold;
  color: ${Colors.gray700};
`;

const ObservacionesCard = styled.View`
  border: 1px solid ${Colors.amber200};
  padding: 12px;
  border-radius: 8px;
  margin-top: 12px;
`;

const ObservacionesText = styled.Text`
  font-size: 14px;
  color: ${Colors.gray700};
  line-height: 20px;
`;