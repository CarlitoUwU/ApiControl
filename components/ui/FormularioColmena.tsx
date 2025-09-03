import { styled } from 'styled-components/native';
import { Colors } from '@/constants/Colors';
import { MaterialIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { Alert, ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

interface Colmena {
  id: string;
  ubicacion: string;
}

interface FormData {
  estado: string;
  cantidadAbejas: string;
  saludReina: string;
  enfermedades: string;
  produccionMiel: string;
  observaciones: string;
}

interface FormularioRegistroProps {
  colmena?: Colmena;
  onBack: () => void;
}

export const FormularioRegistro = ({ colmena, onBack }: FormularioRegistroProps) => {
  const [formData, setFormData] = useState<FormData>({
    estado: 'Activa',
    cantidadAbejas: 'Media',
    saludReina: 'Buena',
    enfermedades: 'Ninguna',
    produccionMiel: '',
    observaciones: ''
  });

  const handleChange = (name: keyof FormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = () => {
    if (!formData.produccionMiel) {
      Alert.alert('Error', 'Por favor ingresa la producción de miel');
      return;
    }

    // onSave(formData);
    onBack();
    Alert.alert('Éxito', 'Registro guardado correctamente');
  };

  return (
    <KeyboardAwareScrollView
      extraScrollHeight={100}
      enableOnAndroid={true}
    >
      <Container>
        <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>
          <BackButton onPress={onBack}>
            <MaterialIcons name="arrow-back" size={18} color={Colors.amber700} />
            <BackText>Volver a detalles</BackText>
          </BackButton>

          <Card>
            <Header>
              <Title>Nuevo registro</Title>
              <Subtitle>{colmena?.id} - {colmena?.ubicacion}</Subtitle>
            </Header>

            <Form>
              <FormGroup>
                <Label>Estado de la colmena</Label>
                <Picker
                  selectedValue={formData.estado}
                  onValueChange={(value: string) => handleChange('estado', value)}
                  style={PickerStyle}
                >
                  <Picker.Item label="Activa" value="Activa" />
                  <Picker.Item label="Inactiva" value="Inactiva" />
                  <Picker.Item label="En tratamiento" value="En tratamiento" />
                  <Picker.Item label="En observación" value="En observación" />
                </Picker>
              </FormGroup>

              <FormGroup>
                <Label>Cantidad de abejas</Label>
                <Picker
                  selectedValue={formData.cantidadAbejas}
                  onValueChange={(value: string) => handleChange('cantidadAbejas', value)}
                  style={PickerStyle}
                >
                  <Picker.Item label="Baja" value="Baja" />
                  <Picker.Item label="Media" value="Media" />
                  <Picker.Item label="Alta" value="Alta" />
                  <Picker.Item label="Muy alta" value="Muy alta" />
                </Picker>
              </FormGroup>

              <FormGroup>
                <Label>Salud de la reina</Label>
                <Picker
                  selectedValue={formData.saludReina}
                  onValueChange={(value: string) => handleChange('saludReina', value)}
                  style={PickerStyle}
                >
                  <Picker.Item label="Mala" value="Mala" />
                  <Picker.Item label="Regular" value="Regular" />
                  <Picker.Item label="Buena" value="Buena" />
                  <Picker.Item label="Excelente" value="Excelente" />
                </Picker>
              </FormGroup>

              <FormGroup>
                <Label>Presencia de enfermedades</Label>
                <Picker
                  selectedValue={formData.enfermedades}
                  onValueChange={(value: string) => handleChange('enfermedades', value)}
                  style={PickerStyle}
                >
                  <Picker.Item label="Ninguna" value="Ninguna" />
                  <Picker.Item label="Varroa" value="Varroa" />
                  <Picker.Item label="Nosema" value="Nosema" />
                  <Picker.Item label="Loque americana" value="Loque americana" />
                  <Picker.Item label="Otra" value="Otra" />
                </Picker>
              </FormGroup>

              <FormGroup>
                <Label>Producción de miel (kg)</Label>
                <Input
                  value={formData.produccionMiel}
                  onChangeText={(value) => handleChange('produccionMiel', value)}
                  placeholder="0.0"
                  keyboardType="numeric"
                  returnKeyType="done"
                />
              </FormGroup>

              <FormGroup>
                <Label>Observaciones</Label>
                <TextArea
                  value={formData.observaciones}
                  onChangeText={(value) => handleChange('observaciones', value)}
                  placeholder="Escribe aquí tus observaciones..."
                  multiline
                  numberOfLines={4}
                  textAlignVertical="top"
                />
              </FormGroup>

              <SaveButton onPress={handleSubmit}>
                <MaterialIcons name="save" size={20} color="#fff" />
                <SaveButtonText>Guardar registro</SaveButtonText>
              </SaveButton>
            </Form>
          </Card>
        </ScrollView>
      </Container>
    </KeyboardAwareScrollView>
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

const Form = styled.View`
  padding: 16px;
`;

const FormGroup = styled.View`
  margin-bottom: 16px;
`;

const Label = styled.Text`
  font-size: 14px;
  color: ${Colors.amber800};
  font-weight: 500;
  margin-bottom: 8px;
`;

// Estilo para el Picker 
const PickerStyle = {
  width: 300,
  borderWidth: 1,
  borderColor: Colors.amber300,
  borderRadius: 8,
  padding: 12,
  backgroundColor: '#ffffffff',
};

const Input = styled.TextInput`
  width: 100%;
  border: 1px solid ${Colors.amber300};
  border-radius: 8px;
  padding: 12px;
  font-size: 16px;
`;

const TextArea = styled.TextInput`
  width: 100%;
  border: 1px solid ${Colors.amber300};
  border-radius: 8px;
  padding: 12px;
  font-size: 16px;
  min-height: 100px;
`;

const SaveButton = styled.TouchableOpacity`
  background-color: ${Colors.amber500};
  border-radius: 8px;
  padding: 16px;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  shadow-color: #000;
  shadow-offset: 0px 2px;
  shadow-opacity: 0.2;
  shadow-radius: 2px;
  elevation: 2;
`;

const SaveButtonText = styled.Text`
  color: #fff;
  font-size: 16px;
  font-weight: bold;
  margin-left: 8px;
`;