// Enum para o Status de Leitura 
    export enum EStatusLeitura {
          QUERO_LER = 'Quero Ler',
          LENDO = 'Lendo',
          LIDO = 'Lido',
          PAUSADO = 'Pausado',
          ABANDONADO = 'Abandonado',
}

// Lista de Status para o Select 
     export const statusOptions = [
          EStatusLeitura.QUERO_LER,
          EStatusLeitura.LENDO,
          EStatusLeitura.LIDO,
          EStatusLeitura.PAUSADO,
          EStatusLeitura.ABANDONADO,
];


export const generosUnicos = [
          'Todos', 
          'Literatura Brasileira', 'Ficção Científica', 'Realismo Mágico', 'Ficção', 
          'Fantasia', 'Romance', 'Biografia', 'História', 'Autoajuda', 
          'Tecnologia', 'Programação', 'Negócios', 'Psicologia', 
          'Filosofia', 'Poesia'
          ];


export interface Livro {
          id: string;
          titulo: string; 
          autor: string; 
          genero: string; 
          ano: number | null; 
          paginasTotal: number | null; 
          paginasAtual: number; 
          status: EStatusLeitura;
          rating: number; 
          synopsis: string;
          coverUrl: string; 
          isbn: string | null;
          notasPessoais: string | null;
}


export interface LivroFormData {
 titulo: string;
 autor: string;
 genero: string;
 ano: string; 
 paginasTotal: string; 
 paginasAtual: string; 
 status: EStatusLeitura;
 rating: string; 
 synopsis: string;
 coverUrl: string;
 isbn: string;
 notasPessoais: string;
}



export const dadosIniciais: Livro[] = [
 {
 id: '1',
 titulo: 'Harry Potter e a Pedra Filosofal',
 autor: ' J.K. Rowling ',
 genero: 'Fantasia',
 ano: 2020,
paginasTotal: 320,
 paginasAtual: 150,
 status: EStatusLeitura.LENDO,
 rating: 4,
 synopsis: 'Experimente a história de magia mais amada do mundo de uma nova forma.',
 coverUrl: 'https://m.media-amazon.com/images/I/71BtQsBUQlL._SL1000_.jpg',
 isbn: '8532531709',
 notasPessoais: 'Excelente, adoro a construção de mundo mágico.',
 },

];