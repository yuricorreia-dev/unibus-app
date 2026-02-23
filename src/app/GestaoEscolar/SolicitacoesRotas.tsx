import React, { useEffect, useRef, useState } from "react";
import {View,Text,StyleSheet,TouchableOpacity,ScrollView,Animated,Easing,Dimensions,} from "react-native";
import Svg, { Circle, Defs, LinearGradient, Stop } from "react-native-svg";
import Icon from "react-native-vector-icons/Feather";
import { useRouter } from "expo-router";
import { useNavigation } from "@react-navigation/native"; // <-- IMPORT

// Dimensões da tela
const { width } = Dimensions.get("window");

export default function SolicitacoesDeRota() {
  const router = useRouter();
  const navigation = useNavigation<any>(); // <-- USAR useNavigation como fallback

  // Simulação de dados
  const rotas = [
    { id: 1, nome: "Rota A - ETE Ministro Fernando Lyra", alunos: 24, rotas: 3 },
    { id: 2, nome: "Rota B - Residencial Alto do Moura", alunos: 19, rotas: 2 },
    { id: 3, nome: "Rota C - Bairro Nova Caruaru", alunos: 31, rotas: 4 },
  ];

  const totalRotas = rotas.length;
  const rotasCriadas = 2;
  const progresso = (rotasCriadas / totalRotas) * 100;

  // Animação do progresso
  const animatedValue = useRef(new Animated.Value(0)).current;
  const [displayValue, setDisplayValue] = useState(0);
  const fadeAnim = useRef(new Animated.Value(0)).current; // fade-in dos cards

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: progresso,
      duration: 1500,
      easing: Easing.out(Easing.ease),
      useNativeDriver: false,
    }).start();

    let start = 0;
    const step = setInterval(() => {
      start += 1;
      if (start <= progresso) setDisplayValue(start);
      else clearInterval(step);
    }, 15);

    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();

    return () => clearInterval(step);
  }, []);

  const size = width * 0.4;
  const strokeWidth = 14;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const strokeDashoffset = animatedValue.interpolate({
    inputRange: [0, 100],
    outputRange: [circumference, 0],
  });

  const handleCriarRota = () => router.push("/GestaoEscolar/cadastroRotas");

  // Função de voltar robusta: tenta voltar na pilha, senão faz replace para painel
  const handleVoltar = () => {
    try {
      // se navigation.canGoBack existir e for true -> volta
      if (navigation && typeof navigation.canGoBack === "function" && navigation.canGoBack()) {
        navigation.goBack();
        return;
      }

      // Caso contrário, tenta router.back() (expo-router)
      if (router && typeof router.back === "function") {
        router.back();
        // router.back() pode não ter efeito se não houver histórico — por isso o fallback abaixo:
      }

      // Fallback definitivo: garantir que o usuário vá para a tela painel
      // Ajuste o caminho se o painel estiver em outra rota (ex: "/painel").
      router.replace("/GestaoEscolar/painel");
    } catch (err) {
      // Em caso de erro, garantir navegação para painel
      router.replace("/GestaoEscolar/painel");
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Cabeçalho */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={handleVoltar}
          style={styles.backButton}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          accessibilityRole="button"
          accessibilityLabel="Voltar"
        >
          <Icon name="arrow-left" size={26} color="#000" />
        </TouchableOpacity>
        <Text style={styles.logo}>UniBus</Text>
        <Text style={styles.subtitle}>Gerenciador do Transporte Escolar</Text>
        <View style={styles.buttonContainer}>
          <Text style={styles.headerButton}>Solicitações de Rota</Text>
        </View>
      </View>

      {/* Gráfico circular */}
      <View style={styles.chartContainer}>
        <Svg width={size} height={size}>
          <Defs>
            <LinearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0%" stopColor="#FFD100" />
              <Stop offset="100%" stopColor="#FFB800" />
            </LinearGradient>
          </Defs>
          <Circle
            stroke="#eee"
            fill="none"
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
          />
          <AnimatedCircle
            stroke="url(#grad)"
            fill="none"
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </Svg>
        <View style={styles.chartInner}>
          <Text style={styles.chartValue}>{displayValue.toFixed(0)}%</Text>
          <Text style={styles.chartLabel}>Rotas criadas</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Feedback de solicitações</Text>

      {/* Cards */}
      {rotas.map((rota) => (
        <Animated.View
          key={rota.id}
          style={[
            styles.card,
            {
              opacity: fadeAnim,
              transform: [
                {
                  translateY: fadeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [20, 0],
                  }),
                },
              ],
            },
          ]}
        >
          <View style={{ flex: 1 }}>
            <Text style={styles.rotaNome}>{rota.nome}</Text>
            <Text style={styles.rotaInfo}>
              Alunos interessados: <Text style={styles.bold}>{rota.alunos}</Text>
            </Text>
            <Text style={styles.rotaInfo}>
              Número de rotas: <Text style={styles.bold}>{rota.rotas}</Text>
            </Text>
          </View>
          <TouchableOpacity style={styles.createButton} onPress={handleCriarRota}>
            <Text style={styles.createButtonText}>Criar rota</Text>
          </TouchableOpacity>
        </Animated.View>
      ))}
    </ScrollView>
  );
}

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: { backgroundColor: "#FFD100", paddingTop: 60, paddingBottom: 30, paddingHorizontal: 20 },
  backButton: { position: "absolute", top: 60, left: 12, zIndex: 10 },
  logo: { fontSize: 26, fontWeight: "bold", color: "#000", textAlign: "center" },
  subtitle: { color: "#333", fontSize: 14, marginBottom: 12, textAlign: "center" },
  buttonContainer: { backgroundColor: "#000", borderRadius: 12, alignSelf: "center", paddingVertical: 10, paddingHorizontal: 20, marginTop: 10 },
  headerButton: { color: "#FFD100", fontWeight: "bold", fontSize: 16 },
  chartContainer: { alignItems: "center", justifyContent: "center", marginVertical: 40 },
  chartInner: { position: "absolute", width: 110, height: 110, backgroundColor: "#fff", borderRadius: 55, alignItems: "center", justifyContent: "center" },
  chartValue: { fontSize: 24, fontWeight: "bold", color: "#000" },
  chartLabel: { fontSize: 13, color: "#777" },
  sectionTitle: { textAlign: "center", color: "#666", marginBottom: 20, fontSize: 14 },
  card: { backgroundColor: "#fff", borderRadius: 16, marginHorizontal: 20, marginBottom: 15, padding: 16, borderWidth: 1, borderColor: "#FFD100", flexDirection: "row", alignItems: "center", shadowColor: "#000", shadowOpacity: 0.1, shadowRadius: 5, elevation: 4 },
  rotaNome: { fontWeight: "bold", fontSize: 15, color: "#333", marginBottom: 6 },
  rotaInfo: { fontSize: 13, color: "#555" },
  bold: { fontWeight: "bold" },
  createButton: { backgroundColor: "#FFD100", borderRadius: 12, paddingVertical: 8, paddingHorizontal: 14, alignSelf: "center" },
  createButtonText: { color: "#000", fontWeight: "bold", fontSize: 13 },
});
