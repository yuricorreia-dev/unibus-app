import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import * as XLSX from 'xlsx';

export type Aluno = {
  id: number;
  nome: string;
  matricula: string;
  turma: string;
  responsavel: string;
  telefone: string;
  ponto: string;
};

// Importa Excel
export async function importarExcel(): Promise<Aluno[] | null> {
  const result = await DocumentPicker.getDocumentAsync({ type: '*/*' });

  // Verifica se foi sucesso
  if (result.type === 'success') {
    const fileUri = result.uri;

    const fileString = await FileSystem.readAsStringAsync(fileUri, {
      encoding: FileSystem.EncodingType.Base64,
    });

    const workbook = XLSX.read(fileString, { type: 'base64' });
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    const data: Aluno[] = XLSX.utils.sheet_to_json(sheet);
    return data;
  }

  return null;
}

// Exporta Excel
export async function exportarExcel(alunos: Aluno[]) {
  const ws = XLSX.utils.json_to_sheet(alunos);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Alunos');

  const wbout = XLSX.write(wb, { type: 'base64', bookType: 'xlsx' });

  const fileUri = FileSystem.documentDirectory + 'alunos.xlsx';
  await FileSystem.writeAsStringAsync(fileUri, wbout, {
    encoding: FileSystem.EncodingType.Base64,
  });

  return fileUri;
}
