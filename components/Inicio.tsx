import { styled } from 'styled-components/native';
import { Button } from './ui/Button';
import { Colors } from '@/constants/Colors';
import { QrScanner } from './ui/QrScanner';
import { colmenasList } from '@/constants/data';
import { ContenedorColmenas } from './ui/ContenedorColmenas';
import { useState } from 'react';
import { SearchInput } from './ui/SearchInput';
import { MostrarColmena } from './MostrarColmena';
import { FormularioRegistro } from './ui/FormularioColmena';
import { HistorialRegistros } from './HistorialRegistros';

const ESTADOS = {
  HOME: 'home',
  SCANNING: 'scanning',
  FORMULARIO: 'formulario',
  MOSTRAR: 'mostrar',
  HISTORIAL: 'historial'
}

export const Inicio = () => {
  const [estado, setEstado] = useState(ESTADOS.HOME);
  const [filtro, setFiltro] = useState('');
  const [buscadorOpen, setBuscadorOpen] = useState(false);
  const [qrData, setQrData] = useState('');

  const handlePressBuscar = () => {
    setBuscadorOpen(!buscadorOpen);
  }

  const handlePressQr = () => {
    setEstado(ESTADOS.SCANNING);
  }

  const handleQrScanned = (data: string) => {
    setQrData(data);
    setEstado(ESTADOS.MOSTRAR);
  }

  const handlePress = (id: string) => {
    setQrData(id);
    setEstado(ESTADOS.MOSTRAR);
  }

  const handleFormulario = () => {
    setEstado(ESTADOS.FORMULARIO);
  }

  const handleRegresar = () => {
    setEstado(ESTADOS.HOME);
  }

  const handleHistorial = () => {
    setEstado(ESTADOS.HISTORIAL);
  }

  const colmenasFiltradas = colmenasList.filter(colmena =>
    colmena.id.toLowerCase().includes(filtro.toLowerCase()) ||
    colmena.ubicacion.toLowerCase().includes(filtro.toLowerCase())
  );

  const colmenasRecientes = colmenasList.slice(0, 3);

  if (estado === ESTADOS.SCANNING) {
    return <QrScanner onQrScanned={handleQrScanned} onClose={handleRegresar} />;
  }
  else if (estado === ESTADOS.MOSTRAR) {
    return <MostrarColmena regresar={handleRegresar} formulario={handleFormulario} historial={handleHistorial} id={qrData} />;
  }
  else if (estado === ESTADOS.FORMULARIO) {
    return <FormularioRegistro onBack={() => setEstado(ESTADOS.MOSTRAR)} />
  }
  else if (estado === ESTADOS.HISTORIAL) {
    return <HistorialRegistros
      colmena={{
        id: "CM-001",
        ubicacion: "Campo Norte"
      }}
      colmenaRegistros={[
        {
          fecha: "2023-10-15",
          estado: "Activa",
          cantidadAbejas: "Alta",
          saludReina: "Excelente",
          enfermedades: "Ninguna",
          produccionMiel: "25",
          observaciones: "Colmena en perfecto estado"
        }
      ]}
      onNuevoRegistro={() => {
        handleFormulario();
      }}
      onVolver={() => {
        setEstado(ESTADOS.MOSTRAR);
      }}
    />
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
        <Title>Control de Colmenas</Title>
        <Button content="Escanear QR de Colmena" icon_name='qr-code' onPress={handlePressQr} />
        <Button content="Buscar Colmena" icon_name='search' textColor={Colors.primary} backgroundColor='#fff' onPress={handlePressBuscar} />
        {buscadorOpen && (
          <>
            <SearchInput onChangeText={setFiltro} />
            {colmenasFiltradas.length > 0 && filtro !== '' ? (
              <ContenedorColmenas colmenas={colmenasFiltradas} onPress={handlePress} mostrarUltimaRevision={false} />
            ) : null}
          </>
        )}
        <ContenedorColmenasRecientes>
          <SubTitle>Colmenas Recientes</SubTitle>
          <ContenedorColmenas colmenas={colmenasRecientes} onPress={handlePress} mostrarUltimaRevision={true} />
        </ContenedorColmenasRecientes>
      </ScrollView>
    </Container>
  );
}

const Container = styled.View`
  flex: 1;
  width: 100%;
  background-color: ${Colors.background};
  align-items: center;
`;

const ScrollView = styled.ScrollView`
  width: 90%;
  margin-top: 20px;
  flex: 1;
  gap: 15px;
`;

const Title = styled.Text`
  font-size: 20px;
  font-weight: bold;
  color: ${Colors.text};
`;

const ContenedorColmenasRecientes = styled.View`
  width: 100%;
`;

const SubTitle = styled.Text`
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 10px;
  color: ${Colors.text};
`;