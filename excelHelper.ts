import * as XLSX from "xlsx";
import * as FileSystem from "expo-file-system";
import * as Sharing from "expo-sharing";

export type Aluno = {
  id: number;
  nome: string;
  matricula: string;
  turma: string;
  responsavel: string;
  telefone: string;
  ponto: string;
};

export async function exportarExcel(alunos: Aluno[]) {
  try {
    // Cria a planilha
    const ws = XLSX.utils.json_to_sheet(alunos);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Alunos");

    // Converte para array de bytes
    const wbout = XLSX.write(wb, { bookType: "xlsx", type: "base64" });

    // Salva em um arquivo temporário
    const fileUri = FileSystem.cacheDirectory + "alunos.xlsx";
    await FileSystem.writeAsStringAsync(fileUri, wbout, { encoding: FileSystem.EncodingType.Base64 });

    // Abre a caixa de compartilhamento
    await Sharing.shareAsync(fileUri, { mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });

    return fileUri;
  } catch (error) {
    console.log("Erro ao exportar Excel:", error);
    throw error;
  }
}
