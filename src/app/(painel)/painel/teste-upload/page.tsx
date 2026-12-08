import { CampoImagem } from "@/components/campo-imagem";

export default function TesteUploadPage() {
  return (
    <div className="max-w-xl space-y-8">
      <h1 className="text-2xl font-semibold">Teste de upload</h1>

      <div className="space-y-2">
        <p className="font-medium">Formato quadrado (presente)</p>
        <CampoImagem name="foto" pasta="presentes" />
      </div>

      <div className="space-y-2">
        <p className="font-medium">Formato redondo (casal)</p>
        <CampoImagem name="fotoCasal" pasta="casal" formato="redondo" />
      </div>
    </div>
  );
}