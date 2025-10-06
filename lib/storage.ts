import { Livro, dadosIniciais } from "./data"; 

const STORAGE_KEY = "bookshelf-livros";

/**
 * Carrega a lista de livros do localStorage.
 * Retorna os dados armazenados, ou a lista inicial (dadosIniciais) se for a primeira vez ou houver erro.
 * @returns {Livro[]} Lista de livros.
 */
export function carregarLivros(): Livro[] {
    // Retorna os dados iniciais se não estiver no ambiente do navegador (como no lado do servidor do Next.js)
    if (typeof window === "undefined") {
        console.warn("localStorage não disponível. Usando dados iniciais.");
        return dadosIniciais;
    }

    const armazenados = localStorage.getItem(STORAGE_KEY);
    
    if (armazenados) {
        try {
            // Tenta fazer o parse e garantir o tipo Livro[]
            return JSON.parse(armazenados) as Livro[];
        } catch (error) {
            console.error("Erro ao fazer parse dos livros no localStorage. Usando dados iniciais.", error);
            // Em caso de erro de parsing, retorna os dados iniciais
            return dadosIniciais;
        }
    }
    
    // Se não há nada armazenado, salva e retorna os dados iniciais
    salvarLivros(dadosIniciais);
    return dadosIniciais;
}

/**
 * Salva a lista de livros no localStorage.
 * @param {Livro[]} livros Lista de livros a ser salva.
 */
export function salvarLivros(livros: Livro[]) {
    if (typeof window === "undefined") {
        console.warn("localStorage não disponível. Não foi possível salvar os dados.");
        return;
    }
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(livros));
    } catch (error) {
        console.error("Erro ao salvar livros no localStorage.", error);
    }
}
