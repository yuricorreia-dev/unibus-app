import React, { useState, useEffect } from 'react'; 
import { View, Text, Image, TouchableOpacity, ScrollView, Alert, StyleSheet, BackHandler } from 'react-native';
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';

export default function PerfilMotorista() {
  const [usuario, setUsuario] = useState({
    nome: 'Hélio Carlos da Silva',
    email: 'hélio123@gmail.com',
    telefone: '(81) 99234-5678',
    tipo: 'Motorista',
    foto: null as string | null,
    onibus: [
      { id: '1', rota: 'Xique-Xique', motorista: 'Roberto Carlos' },
      { id: '2', rota: 'Centro', motorista: 'Roberto Carlos' },
    ],
  });

  useEffect(() => {
    const backAction = () => true;
    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );
    return () => backHandler.remove();
  }, []);

  const [hasGalleryPermission, setHasGalleryPermission] = useState<boolean | null>(null);

  useEffect(() => {
    (async () => {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      setHasGalleryPermission(status === 'granted');
      if (status !== 'granted') {
        Alert.alert('Permissão negada', 'Precisamos de permissão para acessar a galeria.');
      }
    })();
  }, []);

  async function escolherFoto() {
    if (!hasGalleryPermission) {
      Alert.alert('Sem permissão', 'Permissão para acessar a galeria não concedida.');
      return;
    }
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 0.7,
        allowsEditing: true,
        aspect: [1, 1],
      });
      if (!result.canceled) {
        setUsuario((prev) => ({ ...prev, foto: result.assets[0].uri }));
      }
    } catch {
      Alert.alert('Erro', 'Não foi possível selecionar a imagem.');
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.headerContainer}>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerTitle}>Perfil do Motorista</Text>
          <Text style={styles.headerSubtitle}>Visualize suas informações</Text>
        </View>
        <View style={styles.headerRightPlaceholder} />
      </View>

      {/* Foto */}
      <TouchableOpacity onPress={escolherFoto} style={styles.photoContainer}>
        {usuario.foto ? (
          <Image source={{ uri: usuario.foto }} style={styles.photo} />
        ) : (
          <View style={styles.photoPlaceholder}>
            <Ionicons name="person" size={80} color="#0B3954" />
            <Text style={{ color: '#0B3954', marginTop: 10 , fontSize: 12 }}>Clique para adicionar foto</Text>
          </View>
        )}
      </TouchableOpacity>

      {/* Informações */}
      <View style={styles.section}>
        <View style={styles.cardContainer}>
          <Text style={styles.cardTitle}>Informações Pessoais</Text>

          <View style={{ marginTop: 8 }}>
            <Text style={styles.cardDescription}><Text style={{ fontWeight: '700' }}>Nome:</Text> {usuario.nome}</Text>
            <Text style={styles.cardDescription}><Text style={{ fontWeight: '700' }}>Email:</Text> {usuario.email}</Text>
            <Text style={styles.cardDescription}><Text style={{ fontWeight: '700' }}>Telefone:</Text> {usuario.telefone}</Text>
            <Text style={styles.cardDescription}><Text style={{ fontWeight: '700' }}>Tipo:</Text> {usuario.tipo}</Text>
          </View>
        </View>
      </View>

      {/* Rotas */}
      <View style={styles.section}>
        <Text style={styles.cardTitle}>Rotas do Motorista</Text>
        {usuario.onibus.length === 0 ? (
          <Text style={{ color: '#555', fontStyle: 'italic', marginTop: 8 }}>Nenhuma rota cadastrada.</Text>
        ) : (
          usuario.onibus.map((item) => (
            <View key={item.id} style={[styles.cardContainer, { borderColor: '#0B3954' }]}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>Rota: {item.rota}</Text>
              </View>
              <Text style={styles.cardMeta}>Motorista: {item.motorista}</Text>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF8E1" }, // fundo amarelo claro

  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 16,
    backgroundColor: "#FFD700", // header amarelo
  },
  headerTitleWrap: { flex: 1, paddingLeft: 12 },
  headerTitle: { fontSize: 24, fontWeight: "700", color: "#000" }, // texto preto
  headerSubtitle: { fontSize: 13, color: "#333", marginTop: 2 }, // subtítulo escuro
  headerRightPlaceholder: { width: 36 },

  photoContainer: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  photo: {
    width: 140,
    height: 140,
    borderRadius: 70,
  },
  photoPlaceholder: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: "#FFF3B0", // amarelo suave
    justifyContent: 'center',
    alignItems: 'center',
  },
  photoPlaceholderText: { color: "#000", marginTop: 10, fontSize: 12 },

  section: { paddingHorizontal: 16, marginBottom: 20 },

  cardContainer: {
    backgroundColor: "#FFFBE0", // amarelo claro
    borderRadius: 10,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 6,
    borderColor: "#FFD700", // borda amarela
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  cardHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  cardTitle: { fontSize: 16, fontWeight: "700", color: "#FFD700", flex: 1 }, // título amarelo forte
  cardMeta: { marginTop: 6, fontSize: 12, color: "#555" },
  cardDescription: { marginTop: 4, fontSize: 14, color: "#333", lineHeight: 20 },
});
