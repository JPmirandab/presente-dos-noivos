export type PresenteDaLista = {
  id: string;
  nome: string;
  descricao: string | null;
  valorCentavos: number;
  fotoUrl: string | null;
  links: { loja: string; url: string }[];
};

export type CategoriaComPresentes = {
  id: string;
  nome: string;
  presentes: PresenteDaLista[];
};