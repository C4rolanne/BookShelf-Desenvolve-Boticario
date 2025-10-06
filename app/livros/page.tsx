'use client'; 

import React, { useState, useMemo } from 'react';
import { Livro, generosUnicos } from '@/lib/data';
import { carregarLivros } from '@/lib/storage';
import { BookCard } from '@/components/BookCard'; 
import { Input } from '@/components/ui/input'; 
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'; 



export default function LivrosPage() {
  const [searchTerm, setSearchTerm] = useState(''); // termo de busca
  const [selectedGenre, setSelectedGenre] = useState('Todos'); // filtro de gênero

  // Lógica para filtrar a lista: calcula a lista apenas quando a busca ou filtro muda
  const livros = carregarLivros();

  const filteredBooks = useMemo(() => {
   return livros.filter(livro => {

      // busca fica case-insensitive
      const lowerCaseSearch = searchTerm.toLowerCase();
      const matchesSearch = livro.titulo.toLowerCase().includes(lowerCaseSearch) || 
                          livro.autor.toLowerCase().includes(lowerCaseSearch);
      
      // Filtro de Gênero
      const matchesGenre = selectedGenre === 'Todos' || livro.genero === selectedGenre;

      return matchesSearch && matchesGenre;
    });
  }, [searchTerm, selectedGenre]); // Dependências do useMemo

  return (
    <main className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-4xl font-extrabold mb-10 text-center">Nossa Biblioteca</h1>
      
      {/* SEÇÃO DE BUSCA E FILTROS */}
      <section className="flex flex-col sm:flex-row gap-4 mb-8">
        
        {/* Campo de Busca por Título/Autor */}
        <Input 
          type="text"
          placeholder="Buscar por título ou autor..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-grow"
        />
        
        {/* Seletor de Gênero */}
        <Select 
          value={selectedGenre} 
          onValueChange={setSelectedGenre}
        >
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Filtrar por Gênero" />
          </SelectTrigger>
          <SelectContent>
            {generosUnicos.map(genero => (
              <SelectItem key={genero} value={genero}>
                {genero}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

      </section>

      {/* CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredBooks.map((livro: Livro) => (
          <BookCard 
            key={livro.id} 
            livro={livro} 
          />
        ))}
      </div>
      
      {filteredBooks.length === 0 && (
        <p className="text-center text-lg text-gray-500 mt-10">
          Nenhum livro encontrado com os critérios de busca/filtro.
        </p>
      )}
    </main>
  );
}
