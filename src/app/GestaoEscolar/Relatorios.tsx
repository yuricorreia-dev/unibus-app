import React, { useState, useEffect } from 'react';
import {View,Text,TextInput,ScrollView,TouchableOpacity,StyleSheet,Alert,Linking,ActivityIndicator,Platform,} from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

interface SistemaStatus {
  nome: string;
  icone: string;
  valor: string | number;
  cor?: string;
}

export default function Relatorios() {
  const router = useRouter();
  const [descricaoErro, setDescricaoErro] = useState('');
  const [statusSistema, setStatusSistema] = useState<SistemaStatus[]>([]);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    // Status fixo conforme solicitado
    const dados: SistemaStatus[] = [
      { nome: 'Alunos Cadastrados', icone: 'people', valor: 1, cor: '#3498db' },
      { nome: 'Rotas Ativas', icone: 'bus', valor: 3, cor: '#e67e22' },
      { nome: 'Motoristas Ativos', icone: 'person', valor: 1, cor: '#2ecc71' },
      { nome: 'Sincronização', icone: 'sync', valor: '✅ Ok', cor: '#2ecc71' },
      { nome: 'Última Atualização', icone: 'calendar', valor: new Date().toLocaleString(), cor: '#9b59b6' },
    ];
    setStatusSistema(dados);
  }, []);

  const handleRelatarErro = () => {
    if (!descricaoErro.trim()) {
      Alert.alert('Erro', 'Descreva o problema ocorrido.');
      return;
    }

    setSending(true);

    const assunto = encodeURIComponent('Relatório Técnico UNIBUS');
    const corpo = encodeURIComponent(descricaoErro);
    const destinatario = 'unibus.oficial@gmail.com';
    const mailtoUrl = `mailto:${destinatario}?subject=${assunto}&body=${corpo}`;

    setTimeout(() => {
      Linking.openURL(mailtoUrl).catch(() => {
        Alert.alert('Erro', 'Não foi possível abrir o app de email.');
      });

      setDescricaoErro('');
      setSending(false);
      Alert.alert('Sucesso', 'Relatório preparado para envio.');
    }, 1000);
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      {/* HEADER */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.back()}
        activeOpacity={0.7}
      >
        <Ionicons name="arrow-back" size={24} color="white" />
        <Text style={styles.backText}>Voltar</Text>
      </TouchableOpacity>

      <View style={styles.header}>
        <View style={styles.iconWrapper}>
          <Ionicons name="settings-sharp" size={24} color="black" />
        </View>
        <Text style={styles.title}>Painel Técnico UNIBUS</Text>
      </View>

      {/* STATUS DO SISTEMA */}
      <View style={styles.statusContainer}>
        {statusSistema.map((item, index) => (
          <View key={index} style={[styles.card, { borderLeftColor: item.cor, borderLeftWidth: 6 }]}>
            <View style={styles.statusRow}>
              <Ionicons name={item.icone as any} size={24} color={item.cor} />
              <Text style={styles.cardTitle}>{item.nome}</Text>
            </View>
            <Text style={[styles.itemValue, { color: item.cor }]}>{item.valor}</Text>
          </View>
        ))}
      </View>

      {/* RELATAR PROBLEMA */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>🚨 Relatar Problema Técnico</Text>
        <TextInput
          style={styles.input}
          placeholder="Descreva o problema no sistema ou na rota..."
          value={descricaoErro}
          onChangeText={setDescricaoErro}
          multiline
          numberOfLines={6}
          textAlignVertical="top"
          placeholderTextColor="#999"
        />
        <TouchableOpacity
          style={[styles.button, sending && { opacity: 0.7 }]}
          onPress={handleRelatarErro}
          activeOpacity={0.8}
          disabled={sending}
        >
          {sending ? (
            <ActivityIndicator size="small" color="#000" />
          ) : (
            <MaterialIcons name="report-problem" size={22} color="#000" />
          )}
          <Text style={styles.buttonText}>
            {sending ? 'Preparando...' : 'Enviar Relatório via Email'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#fff',
    paddingBottom: 40,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#000',
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
    alignSelf: 'flex-start',
  },
  backText: {
    marginLeft: 6,
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  iconWrapper: {
    width: 50,
    height: 50,
    borderRadius: 14,
    backgroundColor: '#FFCC00',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#000',
    flexShrink: 1,
  },
  statusContainer: {
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
    color: '#333',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 10,
  },
  itemValue: {
    fontSize: 16,
    fontWeight: '700',
  },
  input: {
    backgroundColor: '#f9f9f9',
    borderWidth: 1,
    borderColor: '#ddd',
    padding: Platform.OS === 'ios' ? 16 : 14,
    borderRadius: 12,
    marginBottom: 16,
    color: '#333',
  },
  button: {
    flexDirection: 'row',
    backgroundColor: '#FFCC00',
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  buttonText: {
    color: '#000',
    fontWeight: '700',
    fontSize: 16,
  },
});
