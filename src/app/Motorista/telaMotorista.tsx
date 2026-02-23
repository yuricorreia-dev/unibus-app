import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useRouter } from "expo-router";

import MotoristaPerfilScreen from "./motoristaPerfil";
import MotoristaAvisosScreen from "./motoristaAviso";
import MotoristaConfiguracoesScreen from "./motoristaConfiguracoes";

type IoniconsName = keyof typeof Ionicons.glyphMap;

function MinhasRotasScreen() {
  const router = useRouter();

  const rotas = [
    {
      id: 1,
      nome: "Rota 1",
      estudantes: 20,
      status: "Ativa",
      pontos: [
        { nome: "Sítio Pau Santo", hora: "06:20" },
        { nome: "Fazenda Mirim", hora: "06:40" },
        { nome: "Sítio Vasco", hora: "06:50" },
      ],
    },
    {
      id: 2,
      nome: "Rota 2",
      estudantes: 18,
      status: "Ativa",
      pontos: [
        { nome: "Taquara de São Pedro", hora: "06:10" },
        { nome: "Residencial Alto do Moura", hora: "06:30" },
        { nome: "Posto Agamenom", hora: "06:40" },
        { nome: "Cipó", hora: "06:50" },
      ],
    },
    {
      id: 3,
      nome: "Rota 3",
      estudantes: 15,
      status: "Ativa",
      pontos: [
        { nome: "Vertentes (Escola Belísio Córdula, Agrestina)", hora: "05:50" },
        { nome: "Terra Vermelha (Escola Municipal Tabosa)", hora: "06:30" },
        { nome: "Goiabeira (via local)", hora: "06:35" },
        { nome: "Pitombeira (via local)", hora: "06:40" },
        { nome: "Brejo Velho", hora: "06:45" },
        { nome: "Brejo Novo", hora: "06:50" },
      ],
    },
  ];

  const iniciarRota = (rotaId: number) => {
    router.push({
      pathname: "/Motorista/IniciarRota",
      params: { rotaId: rotaId.toString() },
    });
  };

  const enviarAviso = (rotaId: number) => {
    Alert.alert("📢 Aviso", `O aviso da rota ${rotaId} foi enviado!`);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 30 }}>
      {/* MOTORISTA */}
      <View style={styles.motoristaBox}>
        <Ionicons name="person-circle" size={50} color="#FFD700" />
        <View style={{ marginLeft: 12 }}>
          <Text style={styles.motoristaLabel}>Motorista</Text>
          <Text style={styles.motoristaName}>Hélio</Text>
        </View>
      </View>

      {/* ROTAS */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Rotas Ativas</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{rotas.length} rotas</Text>
        </View>
      </View>

      <ScrollView style={{ marginHorizontal: 16 }} showsVerticalScrollIndicator={false}>
        {rotas.map((rota) => (
          <View key={rota.id} style={styles.card}>
            {/* Header */}
            <View style={styles.cardHeader}>
              <Ionicons name="bus" size={28} color="#FFD700" />
              <View style={{ flex: 1, marginLeft: 10 }}>
                <Text style={styles.cardTitle}>{rota.nome}</Text>
                <Text style={styles.cardSubtitle}>{rota.estudantes} estudantes</Text>
              </View>
              <View style={[styles.status, rota.status === "Ativa" ? { backgroundColor: "#d1f7d6" } : { backgroundColor: "#f7d1d1" }]}>
                <Text style={styles.statusText}>{rota.status}</Text>
              </View>
            </View>

            {/* Pontos */}
            {rota.pontos.map((ponto, idx) => (
              <View key={idx} style={styles.ponto}>
                <Text style={styles.pontoText}>{ponto.nome}</Text>
                <View style={styles.horarioBox}>
                  <Text style={styles.horario}>{ponto.hora}</Text>
                </View>
              </View>
            ))}

            {/* Ações */}
            <View style={styles.buttons}>
              <TouchableOpacity
                style={styles.startButton}
                onPress={() => iniciarRota(rota.id)}
                activeOpacity={0.8}
              >
                <Text style={styles.startButtonText}>Iniciar Rota</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.noticeButton}
                onPress={() => enviarAviso(rota.id)}
                activeOpacity={0.8}
              >
                <Ionicons name="notifications-outline" size={18} color="#FFD700" />
                <Text style={styles.noticeButtonText}>Avisar</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </ScrollView>
  );
}

// =====================
// TABS
// =====================
const Tab = createBottomTabNavigator();

export default function TelaMotoristaTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName: IoniconsName;
          switch (route.name) {
            case "Perfil": iconName = "person-circle-outline"; break;
            case "Minhas Rotas": iconName = "bus-outline"; break;
            case "Avisos": iconName = "notifications-outline"; break;
            case "Configurações": iconName = "settings-outline"; break;
            default: iconName = "alert-circle"; 
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "#FFD700",
        tabBarInactiveTintColor: "#888",
        tabBarStyle: {
          backgroundColor: "#fff",
          borderTopWidth: 0,
          height: 60,
          elevation: 5,
          shadowColor: "#000",
          shadowOpacity: 0.1,
          shadowRadius: 10,
        },
        tabBarLabelStyle: { fontSize: 12, fontWeight: "500", marginBottom: 5 },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Perfil" component={MotoristaPerfilScreen} />
      <Tab.Screen name="Minhas Rotas" component={MinhasRotasScreen} />
      <Tab.Screen name="Avisos" component={MotoristaAvisosScreen} />
      <Tab.Screen name="Configurações" component={MotoristaConfiguracoesScreen} />
    </Tab.Navigator>
  );
}

// =====================
// ESTILOS
// =====================
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f8f8" },
  motoristaBox: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#fff",
    marginHorizontal: 16,
    borderRadius: 16,
    marginTop: 16,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  motoristaLabel: { fontSize: 14, color: "#555" },
  motoristaName: { fontSize: 18, fontWeight: "bold", color: "#000" },
  sectionHeader: { flexDirection: "row", alignItems: "center", marginHorizontal: 16, marginVertical: 8 },
  sectionTitle: { fontSize: 16, fontWeight: "bold", color: "#333" },
  badge: { backgroundColor: "#d1f7d6", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, marginLeft: 8 },
  badgeText: { fontWeight: "500", color: "#000" },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  cardHeader: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  cardTitle: { fontWeight: "bold", fontSize: 16, color: "#333" },
  cardSubtitle: { color: "#666", fontSize: 13 },
  status: { borderRadius: 12, paddingHorizontal: 12, paddingVertical: 4, marginLeft: "auto" },
  statusText: { fontWeight: "500", fontSize: 12, color: "#000" },
  ponto: { flexDirection: "row", justifyContent: "space-between", backgroundColor: "#FFF9D6", padding: 12, borderRadius: 12, marginVertical: 4 },
  pontoText: { fontSize: 14, fontWeight: "500", flexShrink: 1 },
  horarioBox: { backgroundColor: "#FFD700", borderRadius: 20, paddingHorizontal: 10, paddingVertical: 2, justifyContent: "center", alignItems: "center" },
  horario: { fontWeight: "bold", fontSize: 13 },
  buttons: { flexDirection: "row", justifyContent: "space-between", marginTop: 16 },
  startButton: { flex: 1, backgroundColor: "#FFD700", padding: 14, borderRadius: 12, alignItems: "center", marginRight: 10 },
  startButtonText: { fontWeight: "bold", fontSize: 14, color: "#000" },
  noticeButton: { flex: 1, backgroundColor: "#f3f3f3", padding: 14, borderRadius: 12, alignItems: "center", flexDirection: "row", justifyContent: "center" },
  noticeButtonText: { marginLeft: 6, fontSize: 14, fontWeight: "500", color: "#000" },
});
