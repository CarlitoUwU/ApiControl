import { styled } from 'styled-components/native';
import { Button } from './ui/Button';
import { Colors } from '@/constants/Colors';
import { useEffect, useState } from 'react';
import { Colmena, colmenasList } from '@/constants/data';
import { TarjetaColmena } from './TarjetaColmena';

interface MostrarColmenaProps {
  id: string;
  regresar: () => void;
  formulario: () => void;
  historial: () => void;
}

export const MostrarColmena = ({ id, regresar, formulario, historial }: MostrarColmenaProps) => {
  const [colmena, setColmena] = useState<Colmena | null>(null);

  useEffect(() => {
    const data = colmenasList.find(c => c.id === id);
    setColmena(data || null);
  }, [id]);

  const data = {
    id: colmena?.id || '',
    name: colmena?.name || 'Colmena Desconocida',
    ubicacion: colmena?.ubicacion || 'Ubicación Desconocida',
    estado: colmena?.estado || 'Desconocido',
    ultimaRevision: colmena?.ultimaRevision || 'N/A',
    saludReina: "Buena",
    poblacion: "Alta",
    produccionMiel: 8.5

  }

  return (
    <Container>
      <ScrollView
        contentContainerStyle={{
          alignItems: 'center',
          paddingBottom: 20,
          gap: 15
        }}
      >
        <Button content="Volver" fullWidth={false} withPadding={false} icon_name='arrow-back' onPress={regresar} backgroundColor='transparent' textColor={Colors.text} borderColor='transparent' />
        {data && <TarjetaColmena colmena={data} />}
        <Button content="Nuevo Registro" icon_name='add' onPress={formulario} />
        <Button content="Historial de Registros" icon_name='history' onPress={historial} backgroundColor='#fff' textColor={Colors.text} />
      </ScrollView>
    </Container>
  );
}

const Container = styled.View`
  flex: 1;
  width: 100%;
  align-items: center;
  justify-content: center;
`;

const ScrollView = styled.ScrollView`
  width: 90%;
  margin-top: 20px;
  flex: 1;
  gap: 15px;
`;

