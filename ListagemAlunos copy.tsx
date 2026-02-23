// src/app/GestaoEscolar/ListagemAlunos.tsx
import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  StyleSheet,
  Alert,
  TouchableOpacity,
} from "react-native";
import { DataTable, Button } from "react-native-paper";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import * as XLSX from "xlsx";
import * as FileSystem from "expo-file-system/legacy";

import * as Sharing from "expo-sharing";

// Lista de turmas e pontos simulados
const turmas = ["1º A", "1º B", "2º A", "3º A"];
const pontosRota = [
  { id: 1, nome: "Sítio Xique-xique", horario: "06:20" },
  { id: 2, nome: "Vila Xique-xique (casa modelo)", horario: "06:40" },
  { id: 3, nome: "Colégio Margarida Miranda", horario: "07:05" },
  { id: 4, nome: "Sesi", horario: "07:10" },
];

// Tipo de aluno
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

  // Exportar para Excel
  const handleExport = async () => {
  try {
    const ws = XLSX.utils.json_to_sheet(alunosFiltrados);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Alunos");

    // Gera o arquivo em base64
    const wbout = XLSX.write(wb, { type: "base64", bookType: "xlsx" });

    // Caminho do arquivo no dispositivo
    const fileUri = FileSystem.documentDirectory + "alunos.xlsx";

    // Salva o arquivo base64 corretamente
    await FileSystem.writeAsStringAsync(fileUri, wbout, { encoding: "base64" });

    // Compartilha o arquivo com o usuário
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
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#FFD43B" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Busca */}
      <View style={styles.searchBox}>
        <Ionicons name="search" size={20} color="#888" />
        <TextInput
          placeholder="Buscar aluno ou matrícula..."
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
      </View>

      {/* Tabela */}
      <ScrollView horizontal>
        <DataTable>
          <DataTable.Header>
            <DataTable.Title>Nome</DataTable.Title>
            <DataTable.Title>Matrícula</DataTable.Title>
            <DataTable.Title>Turma</DataTable.Title>
            <DataTable.Title>Responsável</DataTable.Title>
            <DataTable.Title>Telefone</DataTable.Title>
            <DataTable.Title>Ponto</DataTable.Title>
          </DataTable.Header>

          {alunosFiltrados.map((aluno) => (
            <DataTable.Row key={aluno.id}>
              <DataTable.Cell>{aluno.nome}</DataTable.Cell>
              <DataTable.Cell>{aluno.matricula}</DataTable.Cell>
              <DataTable.Cell>{aluno.turma}</DataTable.Cell>
              <DataTable.Cell>{aluno.responsavel}</DataTable.Cell>
              <DataTable.Cell>{aluno.telefone}</DataTable.Cell>
              <DataTable.Cell>{aluno.ponto}</DataTable.Cell>
            </DataTable.Row>
          ))}
        </DataTable>
      </ScrollView>

      {/* Botão exportar */}
      <View style={styles.footerButtons}>
        <Button icon="download" mode="contained" onPress={handleExport}>
          Exportar Excel
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F9FA", paddingBottom: 20 },
  header: { backgroundColor: "#1C1C1E", padding: 16, paddingBottom: 24, paddingTop: 70 },
  headerTop: { flexDirection: "row", alignItems: "center", marginBottom: 16 },
  headerTitle: { color: "#FFD43B", fontSize: 18, fontWeight: "bold" },
  headerSubtitle: { color: "#DDD", fontSize: 12 },
  backButton: { padding: 8, marginLeft: 8 },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    marginHorizontal: 12,
    marginTop: 12,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 14 },
  footerButtons: {
    paddingHorizontal: 12,
    marginTop: 12,
  },
});
