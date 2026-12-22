// У pdfmake 0.3 нет своей типизации, а @types/pdfmake описывает старую сборку:
// объявляем только то, что использует скрипт.
declare module 'pdfmake' {
  export interface PdfDocument {
    getBuffer(): Promise<Buffer>;
    write(filePath: string): Promise<void>;
  }
  export interface PdfMake {
    addFonts(fonts: Record<string, Record<string, string>>): void;
    setUrlAccessPolicy(callback: (url: string) => boolean): void;
    localAccessPolicy?: (path: string) => boolean;
    createPdf(definition: unknown): PdfDocument;
  }
  const pdfmake: PdfMake;
  export default pdfmake;
}

declare module 'pdfmake/fonts/Roboto.js' {
  const fonts: Record<string, Record<string, string>>;
  export default fonts;
}
