import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
  ScrollView,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { useRouter } from "expo-router";

export default function ConfiguracoesMotorista() {
  const [mapaBloqueado, setMapaBloqueado] = useState(false);
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Icon name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Icon name="settings" size={24} color="#000" style={styles.icon} />
        <View>
          <Text style={styles.headerTitle}>Configurações</Text>
          <Text style={styles.subTitle}>Motorista</Text>
        </View>
      </View>

      {/* Lista de opções */}
      <ScrollView style={styles.content}>
        <TouchableOpacity style={styles.item}>
          <Text style={styles.itemText}>Perfil</Text>
          <Icon name="chevron-forward" size={20} color="#999" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.item}>
          <Text style={styles.itemText}>Meus endereços</Text>
          <Icon name="chevron-forward" size={20} color="#999" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.item}>
          <Text style={styles.itemText}>Ocultar telefone</Text>
          <Icon name="chevron-forward" size={20} color="#999" />
        </TouchableOpacity>

        <View style={styles.itemSwitch}>
          <View>
            <Text style={styles.itemText}>Mapa na tela bloqueada</Text>
            <Text style={styles.subItemText}>
              Mostrar localização do motorista etc.
            </Text>
          </View>
          <Switch
            value={mapaBloqueado}
            onValueChange={setMapaBloqueado}
            thumbColor="#fff"
            trackColor={{ false: "#ccc", true: "#FFD700" }}
          />
        </View>

        <TouchableOpacity style={styles.item}>
          <Text style={styles.itemText}>Privacidade</Text>
          <Icon name="chevron-forward" size={20} color="#999" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.item}>
          <Text style={styles.itemText}>Termos de Uso</Text>
          <Icon name="chevron-forward" size={20} color="#999" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.item}>
          <Text style={styles.itemText}>Sobre</Text>
          <Icon name="chevron-forward" size={20} color="#999" />
        </TouchableOpacity>

        {/* Botão Sair */}
        <TouchableOpacity
          style={styles.item}
          onPress={() => router.push("/")}
        >
          <Text style={[styles.itemText, { color: "red" }]}>Sair</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

// Estilos
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    backgroundColor: "#FFD700",
    paddingTop: 40,
    paddingBottom: 15,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
  },
  icon: {
    marginHorizontal: 10,
    backgroundColor: "#fff",
    padding: 6,
    borderRadius: 50,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
  },
  subTitle: {
    fontSize: 14,
    color: "#000",
  },
  content: {
    marginTop: 10,
  },
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 18,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  itemSwitch: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 18,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
    alignItems: "center",
  },
  itemText: {
    fontSize: 16,
    color: "#000",
  },
  subItemText: {
    fontSize: 13,
    color: "#888",
    marginTop: 2,
  },
});
