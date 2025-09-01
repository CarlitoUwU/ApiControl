import { Colors } from '@/constants/Colors';
import { Colmena } from '@/constants/data';
import { styled } from 'styled-components/native';

interface ContenedorColmenasProps {
  colmenas: Colmena[];
  mostrarUltimaRevision: boolean;
  onPress: (id: string) => void;
}

interface TextEstadoProps {
  estado: string;
}

interface CardProps {
  esUltima?: boolean;
}

export const ContenedorColmenas = ({ colmenas, mostrarUltimaRevision, onPress }: ContenedorColmenasProps) => {

  return (
    <Container>
      {colmenas.map((colmena, index) => (
        <ColmenaCard key={colmena.id} esUltima={index === colmenas.length - 1} onPress={() => onPress(colmena.id)}>
          <TextName>{colmena.name}</TextName>
          <TextUbicacion>{colmena.ubicacion}</TextUbicacion>
          <ContenedorDescripcion>
            <TextEstado estado={colmena.estado} >{colmena.estado}</TextEstado>
            {mostrarUltimaRevision && colmena.ultimaRevision && (
              <TextUltimaRevision>Última Revisión: {colmena.ultimaRevision}</TextUltimaRevision>
            )}
          </ContenedorDescripcion>
        </ColmenaCard>
      ))}
    </Container>
  );
}

const Container = styled.View`
  align-items: center;
  justify-content: center;
  background-color: #ffffffff;
  width: 100%;
  border: 2px solid ${Colors.secondary}; /* Borde más grueso */
  border-radius: 12px; /* Bordes más redondeados */
`;

const ColmenaCard = styled.TouchableOpacity<CardProps>`
  width: 100%;
  padding: 15px;
  border-bottom-width: 1px;
  border-bottom-color: ${Colors.secondary};
  background-color: transparent;
  ${(props) => props.esUltima ? 'border-bottom-width: 0;' : ''}
`;

const TextName = styled.Text`
  font-size: 20px;
  font-weight: bold;
  color: ${Colors.text}
`;

const TextUbicacion = styled.Text`
  font-size: 16px;
  color: gray;
`;

const ContenedorDescripcion = styled.View`
  flex-direction: row;
  justify-content: space-between;
  margin-top: 10px;
`;

const TextUltimaRevision = styled.Text`
  font-size: 14px;
  color: gray;
`;

const TextEstado = styled.Text<TextEstadoProps>`
  font-weight: bold;
  width: 70px;
  text-align: center;
  background-color: ${props =>
    props.estado === 'Activa' ? '#DCFCE7' : '#fee2e2'};
  padding: 4px 8px;
  border-radius: 15px;
  color: ${props =>
    props.estado === 'Activa' ? '#166534' : '#991B1B'};
`;