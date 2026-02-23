// NovoAvisoScreen.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
import { useRouter } from "expo-router";

export default function NovoAvisoScreen() {
  const router = useRouter();

  const [titulo, setTitulo] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [prioridade, setPrioridade] = useState("media");

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.push("/Motorista/motoristaAviso")}>
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>

        <View style={{ flex: 1, alignItems: "center" }}>
          <Text style={styles.headerTitle}>Novo Aviso</Text>
          <Text style={styles.subTitle}>Rota Vassoura</Text>
        </View>

        <Ionicons name="chatbox-ellipses-outline" size={24} color="black" />
      </View>

      {/* CONTEÚDO */}
      <ScrollView style={{ flex: 1, padding: 16 }}>
        {/* Título */}
        <Text style={styles.label}>Criar Novo Aviso</Text>
        <TextInput
          placeholder="Ex: Atraso de 15 minutos"
          value={titulo}
          onChangeText={setTitulo}
          style={styles.input}
        />

        {/* Mensagem */}
        <Text style={styles.label}>Mensagem</Text>
        <TextInput
          placeholder="Digite sua mensagem para os estudantes..."
          value={mensagem}
          onChangeText={setMensagem}
          style={[styles.input, styles.textArea]}
          multiline
        />

        {/* Prioridade */}
        <Text style={styles.label}>Prioridade</Text>
        <View style={styles.pickerBox}>
          <Picker
            selectedValue={prioridade}
            onValueChange={(itemValue) => setPrioridade(itemValue)}
          >
            <Picker.Item label="🔵 Média - Aviso importante" value="media" />
            <Picker.Item label="🟠 Alta - Urgente" value="alta" />
            <Picker.Item label="🟢 Baixa - Informativo" value="baixa" />
          </Picker>
        </View>

        {/* Destinatários */}
        <Text style={styles.label}>Destinatários</Text>
        <View style={styles.destinatarioBox}>
          <Ionicons name="people-outline" size={18} color="#FFD600" />
          <Text style={{ marginLeft: 6 }}>
            Todos os estudantes da Rota Vassoura (25 alunos)
          </Text>
        </View>
      </ScrollView>

      {/* BOTOES */}
      <View style={styles.footerButtons}>
        <TouchableOpacity style={styles.deleteButton}>
          <Text style={{ color: "black", fontWeight: "bold" }}>Excluir Aviso</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.sendButton}>
          <Ionicons name="send-outline" size={18} color="black" />
          <Text style={{ marginLeft: 6, fontWeight: "bold" }}>Enviar Aviso</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// =====================
// ESTILOS
// =====================
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFD600",
    padding: 16,
  },
  headerTitle: { fontSize: 18, fontWeight: "bold" },
  subTitle: { fontSize: 12, color: "#555" },
  label: { marginTop: 12, marginBottom: 6, fontWeight: "bold", fontSize: 14 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    backgroundColor: "#fff",
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
  },
  pickerBox: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    overflow: "hidden",
    backgroundColor: "#fff",
  },
  destinatarioBox: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    backgroundColor: "#f9f9f9",
  },
  footerButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
  },
  deleteButton: {
    flex: 1,
    alignItems: "center",
    padding: 12,
    marginRight: 8,
    backgroundColor: "#e5e5e5",
    borderRadius: 8,
  },
  sendButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
    backgroundColor: "#FFD600",
    borderRadius: 8,
  },
});
