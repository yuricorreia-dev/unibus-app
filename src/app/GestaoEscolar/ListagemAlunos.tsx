import React, { useState, useMemo } from "react";
import {View,Text,TextInput,ScrollView,StyleSheet,Alert,TouchableOpacity,} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import * as XLSX from "xlsx";
import * as FileSystem from "expo-file-system/legacy";
import * as Sharing from "expo-sharing";

const turmas = ["1º A", "1º B", "2º A", "3º A"];
const pontosRota = [
  { id: 1, nome: "Sítio Xique-xique", horario: "06:20" },
  { id: 2, nome: "Vila Xique-xique (casa modelo)", horario: "06:40" },
  { id: 3, nome: "Colégio Margarida Miranda", horario: "07:05" },
  { id: 4, nome: "Sesi", horario: "07:10" },
];

export type Aluno = {
  id: number;
  nome: string;
  matricula: string;
  turma: string;
  responsavel: string;
  telefone: string;
  ponto: string;
};

export default function ListagemAlunos() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [turmaSelecionada, setTurmaSelecionada] = useState("all");

  const [alunos, setAlunos] = useState<Aluno[]>([
    { id: 1, nome: "Ana Maria Silva", matricula: "2024001", turma: "1º A", responsavel: "Maria Silva", telefone: "(87) 99999-0001", ponto: pontosRota[0].nome },
    { id: 2, nome: "João Pedro Santos", matricula: "2024002", turma: "1º A", responsavel: "Pedro Santos", telefone: "(87) 99999-0002", ponto: pontosRota[1].nome },
    { id: 3, nome: "Maria Eduarda Lima", matricula: "2024003", turma: "1º B", responsavel: "Eduardo Lima", telefone: "(87) 99999-0003", ponto: pontosRota[0].nome },
    { id: 4, nome: "Carlos Eduardo", matricula: "2024004", turma: "2º A", responsavel: "Carlos Oliveira", telefone: "(87) 99999-0004", ponto: pontosRota[2].nome },
    { id: 5, nome: "Beatriz Ferreira", matricula: "2024005", turma: "2º A", responsavel: "Ferreira Costa", telefone: "(87) 99999-0005", ponto: pontosRota[1].nome },
    { id: 6, nome: "Lucas Gabriel", matricula: "2024006", turma: "3º A", responsavel: "Gabriel Ferreira", telefone: "(87) 99999-0006", ponto: pontosRota[3].nome },
  ]);

  // Filtra alunos por busca e turma
  const alunosFiltrados = useMemo(() => {
    return alunos.filter((aluno) => {
      const matchSearch =
        aluno.nome.toLowerCase().includes(search.toLowerCase()) ||
        aluno.matricula.includes(search);
      const matchTurma =
        turmaSelecionada === "all" || aluno.turma === turmaSelecionada;
      return matchSearch && matchTurma;
    });
  }, [search, turmaSelecionada, alunos]);

  // Exportar Excel
  const handleExport = async () => {
    try {
      const ws = XLSX.utils.json_to_sheet(alunosFiltrados);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Alunos");
      const wbout = XLSX.write(wb, { type: "base64", bookType: "xlsx" });
      const fileUri = FileSystem.documentDirectory + "alunos.xlsx";
      await FileSystem.writeAsStringAsync(fileUri, wbout, { encoding: "base64" });
      await Sharing.shareAsync(fileUri);
      Alert.alert("Exportação", "Excel exportado com sucesso!");
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : String(error);
      Alert.alert("Erro", msg);
    }
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Ionicons name="school" size={28} color="#FFD43B" />
          <View style={{ marginLeft: 8, flex: 1 }}>
            <Text style={styles.headerTitle}>Listagem de Alunos</Text>
            <Text style={styles.headerSubtitle}>ETE Ministro Fernando Lyra</Text>
          </View>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Ionicons name="arrow-forward" size={24} color="#FFD43B" />
          </TouchableOpacity>
        </View>
      </View>

      {/* BUSCA */}
      <View style={styles.searchBox}>
        <Ionicons name="search" size={20} color="#888" />
        <TextInput
          placeholder="Buscar aluno ou matrícula..."
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
          placeholderTextColor="#888"
        />
      </View>

      {/* FILTROS - Barra horizontal de turmas */}
      <View style={[styles.filterContainer, { zIndex: 10 }]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <TouchableOpacity
            style={[styles.filterButton, turmaSelecionada === "all" && styles.filterButtonActive]}
            onPress={() => setTurmaSelecionada("all")}
          >
            <Text style={[styles.filterText, turmaSelecionada === "all" && styles.filterTextActive]}>
              Todas ({alunos.length})
            </Text>
          </TouchableOpacity>
          {turmas.map((turma) => {
            const count = alunos.filter((a) => a.turma === turma).length;
            return (
              <TouchableOpacity
                key={turma}
                style={[styles.filterButton, turmaSelecionada === turma && styles.filterButtonActive]}
                onPress={() => setTurmaSelecionada(turma)}
              >
                <Text style={[styles.filterText, turmaSelecionada === turma && styles.filterTextActive]}>
                  {turma} ({count})
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {/* LISTA DE ALUNOS */}
        {alunosFiltrados.length === 0 ? (
          <View style={styles.emptyBox}>
            <Ionicons name="alert-circle" size={40} color="gray" />
            <Text style={styles.emptyText}>Nenhum aluno encontrado</Text>
          </View>
        ) : (
          alunosFiltrados.map((aluno) => (
            <View key={aluno.id} style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={styles.cardIcon}>
                  <Text style={{ fontWeight: "bold", fontSize: 16 }}>
                    {aluno.nome.charAt(0)}
                  </Text>
                </View>
                <View>
                  <Text style={styles.cardTitle}>{aluno.nome}</Text>
                  <Text style={styles.cardSubtitle}>Responsável: {aluno.responsavel}</Text>
                </View>
              </View>

              <View style={styles.cardInfoRow}>
                <View style={styles.infoBlock}>
                  <Text style={styles.infoLabel}>Matrícula</Text>
                  <Text style={styles.infoValue}>{aluno.matricula}</Text>
                </View>
                <View style={styles.infoBlock}>
                  <Text style={styles.infoLabel}>Turma</Text>
                  <Text style={styles.infoValue}>{aluno.turma}</Text>
                </View>
                <View style={styles.infoBlock}>
                  <Text style={styles.infoLabel}>Telefone</Text>
                  <Text style={styles.infoValue}>{aluno.telefone}</Text>
                </View>
                <View style={styles.infoBlock}>
                  <Text style={styles.infoLabel}>Ponto</Text>
                  <Text style={styles.infoValue}>{aluno.ponto}</Text>
                </View>
              </View>
            </View>
          ))
        )}

        {/* BOTÃO EXPORTAR */}
        <TouchableOpacity style={styles.exportButton} onPress={handleExport}>
          <Ionicons name="download" size={22} color="#000" />
          <Text style={styles.exportButtonText}>Exportar Lista de Alunos</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F9FA" },

  header: { backgroundColor: "#1C1C1E", padding: 16, paddingBottom: 24, paddingTop: 70 },
  headerTop: { flexDirection: "row", alignItems: "center", marginBottom: 16, position: "relative" },
  headerTitle: { color: "#FFD43B", fontSize: 18, fontWeight: "bold" },
  headerSubtitle: { color: "#DDD", fontSize: 12 },
  backButton: { padding: 8, marginLeft: 8 },

  searchBox: { flexDirection: "row", alignItems: "center", backgroundColor: "#FFF", marginHorizontal: 12, marginTop: 12, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 6, elevation: 2 },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 14 },

  filterContainer: { marginHorizontal: 12, marginTop: 12 },
  filterButton: { backgroundColor: "#EEE", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, marginRight: 8, width: 100, alignItems: "center" },
  filterButtonActive: { backgroundColor: "#FFD43B" },
  filterText: { fontSize: 12, color: "#333" },
  filterTextActive: { color: "#000", fontWeight: "bold" },

  scrollContainer: { paddingHorizontal: 12, paddingBottom: 20 },

  card: { backgroundColor: "#FFF", borderRadius: 16, padding: 16, marginBottom: 16, elevation: 3, borderWidth: 1, borderColor: "#EEE" },
  cardHeader: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  cardIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: "#FFD43B", justifyContent: "center", alignItems: "center", marginRight: 12 },
  cardTitle: { fontSize: 16, fontWeight: "bold", color: "#1C1C1E" },
  cardSubtitle: { fontSize: 12, color: "#555" },

  cardInfoRow: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  infoBlock: { marginBottom: 8, width: "48%" },
  infoLabel: { fontSize: 12, color: "#888" },
  infoValue: { fontSize: 14, fontWeight: "bold", color: "#333" },

  emptyBox: { justifyContent: "center", alignItems: "center", paddingVertical: 40 },
  emptyText: { marginTop: 12, fontSize: 14, color: "#888" },

  exportButton: { flexDirection: "row", alignItems: "center", justifyContent: "center", backgroundColor: "#FFD43B", padding: 12, borderRadius: 16, marginTop: 12 },
  exportButtonText: { marginLeft: 8, fontWeight: "bold", color: "#000" },
});
