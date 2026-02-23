declare module 'expo-file-system' {
  export const documentDirectory: string;
  export const cacheDirectory: string;

  export const EncodingType: {
    UTF8: 'utf8';
    Base64: 'base64';
  };

  export type FileInfoResult = {
    exists: boolean;
    isDirectory: boolean;
    size?: number;
    uri: string;
  };

  export function writeAsStringAsync(
    uri: string,
    contents: string,
    options: { encoding: 'utf8' | 'base64' }
  ): Promise<void>;

  export function readAsStringAsync(
    uri: string,
    options?: { encoding?: 'utf8' | 'base64' }
  ): Promise<string>;

  export function getInfoAsync(
    uri: string,
    options?: { size?: boolean; md5?: boolean }
  ): Promise<FileInfoResult>;

  export function deleteAsync(
    uri: string,
    options?: { idempotent?: boolean }
  ): Promise<void>;
}
