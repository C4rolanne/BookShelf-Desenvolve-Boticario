'use client'; 

import React, { createContext, useContext, useState, useEffect, useMemo, ReactNode } from 'react';
import { carregarLivros, salvarLivros } from '@/lib/storage'; 
import { Livro, EStatusLeitura, LivroFormData } from '@/lib/data'; 

//  Tipagem do Estado e do Contexto
interface BookshelfStats {
    totalLivros: number;
    lendoAgora: number;
    finalizados: number;
    paginasLidas: number;
}

interface BookshelfContextType extends BookshelfStats {
    livros: Livro[];
    isLoading: boolean;
    adicionarLivro: (data: LivroFormData) => Livro; 
}

const BookshelfContext = createContext<BookshelfContextType | undefined>(undefined);

//  Provedor de Contexto
export function BookshelfProvider({ children }: { children: ReactNode }) {
    const [livros, setLivros] = useState<Livro[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // Carregamento inicial do localStorage
    useEffect(() => {
        const livrosArmazenados = carregarLivros(); 
        setLivros(livrosArmazenados);
        setIsLoading(false);
    }, []); 

    // Effect para salvar a lista no localStorage
    useEffect(() => {
        if (!isLoading) {
            salvarLivros(livros);
        }
    }, [livros, isLoading]);
    
    //  Função de Adicionar Livro 
    const adicionarLivro = (data: LivroFormData): Livro => {
        const novoLivro: Livro = {
            id: crypto.randomUUID(), 
            titulo: data.titulo,
            autor: data.autor,
            genero: data.genero || 'Gênero Não Informado',
            
            // Conversão de Strings para Numbers/Nulls:
            ano: data.ano ? Number(data.ano) : null,
            paginasTotal: data.paginasTotal ? Number(data.paginasTotal) : null,
            paginasAtual: Number(data.paginasAtual) || 0,
            rating: data.rating ? Number(data.rating) : 0,
            
            // Campos de texto:
            status: data.status,
            synopsis: data.synopsis || '',
            coverUrl: data.coverUrl || '',
            isbn: data.isbn || null,
            notasPessoais: data.notasPessoais || null,
        };
        
        setLivros(prev => {
            const listaAtualizada = [...prev, novoLivro];
            return listaAtualizada;
        }); 
        
        return novoLivro;
    };
    
    //  Cálculo das Estatísticas (para o Dashboard)
    const stats = useMemo<BookshelfStats>(() => {
        const totalLivros = livros.length;
        const lendoAgora = livros.filter(l => l.status === EStatusLeitura.LENDO).length;
        const finalizados = livros.filter(l => l.status === EStatusLeitura.LIDO).length;
        
        const paginasLidas = livros.reduce((total, livro) => {
            const paginasAtuais = livro.paginasAtual || 0;
            return total + paginasAtuais;
        }, 0);

        return { totalLivros, lendoAgora, finalizados, paginasLidas };
    }, [livros]);

    // Combina todos os valores para o contexto
    const contextValue = useMemo(() => ({
        livros,
        isLoading,
        adicionarLivro,
        ...stats,
    }), [livros, isLoading, adicionarLivro, stats]);
    
    return (
        <BookshelfContext.Provider value={contextValue}>
            {children}
        </BookshelfContext.Provider>
    );
}

//  O Hook para Consumo
export function useBookshelf() {
    const context = useContext(BookshelfContext);
    if (context === undefined) {
        throw new Error('useBookshelf must be used within a BookshelfProvider');
    }
    return context;
}