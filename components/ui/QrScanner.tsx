import { useState, useEffect } from 'react';
import { StyleSheet, Button } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { MaterialIcons } from '@expo/vector-icons';
import { styled } from 'styled-components/native';
import { Colors } from '@/constants/Colors';

interface QrScannerProps {
  onQrScanned: (data: string) => void;
  onClose: () => void;
}

export const QrScanner = ({ onQrScanned, onClose }: QrScannerProps) => {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    if (!permission?.granted) {
      requestPermission();
    }
  }, [permission, requestPermission]);

  const handleBarCodeScanned = (scanningResult: { data: string }) => {
    setScanned(true);
    onQrScanned(scanningResult.data);
    setScanned(false);
  };

  if (!permission) {
    return <Container><Text>Solicitando permiso...</Text></Container>;
  }

  if (!permission.granted) {
    return (
      <Container>
        <Text>Necesitamos permiso para usar la cámara</Text>
        <Button onPress={requestPermission} title="Conceder permiso" />
      </Container>
    );
  }

  return (
    <Container>
      <CameraView
        style={StyleSheet.absoluteFillObject}
        facing={'back'}
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ['qr'],
        }}
      />

      <Overlay>
        <CloseButton onPress={onClose}>
          <MaterialIcons name="close" size={30} color="#fff" />
        </CloseButton>

        <ScannerFrame>
          <FrameCorner style={{ top: 0, left: 0 }} />
          <FrameCorner style={{ top: 0, right: 0 }} />
          <FrameCorner style={{ bottom: 0, left: 0 }} />
          <FrameCorner style={{ bottom: 0, right: 0 }} />
        </ScannerFrame>

        <Instructions>Enfoca el código QR dentro del marco</Instructions>
      </Overlay>
    </Container>
  );
};

const Container = styled.View`
  flex: 1;
  background-color: #000;
`;

const Overlay = styled.View`
  flex: 1;
  background-color: rgba(0, 0, 0, 0.5);
  align-items: center;
  justify-content: center;
`;

const CloseButton = styled.TouchableOpacity`
  position: absolute;
  top: 50px;
  right: 20px;
  background-color: rgba(0, 0, 0, 0.6);
  padding: 10px;
  border-radius: 30px;
  z-index: 10;
`;

const ScannerFrame = styled.View`
  width: 250px;
  height: 250px;
  border-width: 2px;
  border-color: #fff;
  background-color: transparent;
  position: relative;
`;

const FrameCorner = styled.View`
  position: absolute;
  width: 30px;
  height: 30px;
  border-color: ${Colors.primary};
  background-color: transparent;
`;

const Instructions = styled.Text`
  color: #fff;
  margin-top: 30px;
  font-size: 16px;
  text-align: center;
`;

const Text = styled.Text`
  color: #fff;
  font-size: 16px;
`;