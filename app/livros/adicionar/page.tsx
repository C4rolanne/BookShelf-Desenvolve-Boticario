'use client'; 

import React, { useState } from 'react';

import { Input } from '@/components/ui/input'; 
import { Button } from '@/components/ui/button'; 
import { Label } from '@/components/ui/label'; 
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';


import { useBookshelf } from '@/lib/hooks/useBookshelf'; 
import { EStatusLeitura, LivroFormData } from '@/lib/data'; // Tipos de dados e Enum 


export default function AdicionarLivroPage() {

// 1. ESTADOS DO FORMULÁRIO
 const { adicionarLivro } = useBookshelf();

    const [titulo, setTitulo] = useState('');
    const [autor, setAutor] = useState('');
    const [capaUrl, setCapaUrl] = useState('');
    const [genero, setGenero] = useState('');
    const [totalPaginas, setTotalPaginas] = useState('');
    const [paginaAtual, setPaginaAtual] = useState('');
    const [statusLeitura, setStatusLeitura] = useState('A ser Lido');
    const [avaliacao, setAvaliacao] = useState('');
    const [notas, setNotas] = useState('');
    const [isbn, setIsbn] = useState(''); 
    const [ano, setAno] = useState(''); 
    const [synopsis, setSynopsis] = useState('');

    // Funções para lidar com números - para campos como páginas, avaliação e ano
    const handleNumberChange = (setter: React.Dispatch<React.SetStateAction<string>>, value: string) => {
 if (value === '' || /^\d+$/.test(value)) {
 setter(value);
 }
 };
    
 const handleSubmit = (e: React.FormEvent) => {
 e.preventDefault(); 
 

 // Validação de Título e Autor 
 if (!titulo || !autor) {
 alert("Por favor, preencha Título e Autor.");
return;
 }

    
   
 const novoLivroData: LivroFormData = { 
    titulo, 
    autor, 
    genero, 
    coverUrl: capaUrl, 
    paginasTotal: totalPaginas, 
    rating: avaliacao,
    notasPessoais: notas, 
    ano: ano,
    synopsis: synopsis,
    isbn, 
    paginasAtual: paginaAtual, 
    status: statusLeitura as EStatusLeitura, 
 };
    
    // hook
    adicionarLivro(novoLivroData);

 console.log("Livro cadastrado com sucesso!", novoLivroData);
 alert("Livro cadastrado com sucesso!")
 

 // Resetar campos 
    setTitulo(''); setAutor(''); setCapaUrl(''); setGenero('');
    setTotalPaginas(''); setPaginaAtual(''); setAvaliacao(''); setNotas('');
    setStatusLeitura('A ser Lido');
    setIsbn(''); 
    setAno('');
    setSynopsis('');
 };

 return (
 <main className="max-w-2xl mx-auto px-4 py-10">
<h1 className="text-3xl font-bold mb-8 text-center">Cadastrar Novo Livro</h1>

 <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg shadow-xl border">

   {/* CAMPO TÍTULO*/}
    <div className="space-y-2">
        <Label htmlFor="titulo">Título </Label>
        <Input id="titulo" placeholder="Ex: O Nome do Vento" value={titulo} onChange={(e) => setTitulo(e.target.value)} required />
    </div>

   {/* CAMPO AUTOR  */}
    <div className="space-y-2">
        <Label htmlFor="autor">Autor </Label>
        <Input id="autor" placeholder="Ex: Patrick Rothfuss" value={autor} onChange={(e) => setAutor(e.target.value)} required />
    </div>
        
        {/*  ANO */}
        <div className="space-y-2">
            <Label htmlFor="ano">Ano de Publicação</Label>
            <Input 
                id="ano" type="number" placeholder="2024" value={ano} 
                onChange={(e) => handleNumberChange(setAno, e.target.value)} 
             />
        </div>

    {/* URL da Capa e Preview */}
    <div className="flex gap-4">
    <div className="space-y-2 flex-grow">
        <Label htmlFor="capaUrl">URL da Capa</Label>
        <Input id="capaUrl" placeholder="http://exemplo.com/capa.jpg" value={capaUrl} onChange={(e) => setCapaUrl(e.target.value)} />
     </div>
    
    {/* Preview da Capa */}
        {capaUrl && (
        <div className="w-24 h-36 border rounded-md overflow-hidden flex-shrink-0 bg-gray-100 flex items-center justify-center shadow-inner">
        <img 
        src={capaUrl} 
        alt="Preview da Capa" 
        className="w-full h-full object-contain"
        onError={(e) => { 
        e.currentTarget.src = "/cat.svg"; 
        e.currentTarget.style.objectFit = 'contain';
        e.currentTarget.style.width = '50%'; 
     }}
     />
     </div>
     )}
     </div>
     
    {/* Total de Páginas e Página Atual */}
           <div className="flex gap-4">
           <div className="space-y-2 flex-1">
                    <Label htmlFor="totalPaginas">Total de Páginas</Label>
                    <Input 
                id="totalPaginas" type="number" placeholder="350" value={totalPaginas} 
                onChange={(e) => handleNumberChange(setTotalPaginas, e.target.value)} 
              />
          </div>
   <div className="space-y-2 flex-1">
     <Label htmlFor="paginaAtual">Página Atual</Label>
    <Input 
    id="paginaAtual" type="number" placeholder="50" value={paginaAtual} 
     onChange={(e) => handleNumberChange(setPaginaAtual, e.target.value)} 
     />
     </div>
     </div>

      {/* Status de Leitura (SELECT) */}
            <div className="space-y-2">
             <Label htmlFor="statusLeitura">Status de Leitura</Label>
             <Select value={statusLeitura} onValueChange={setStatusLeitura}>
                <SelectTrigger id="statusLeitura">
                  <SelectValue placeholder="Selecione o status do livro" />
                 </SelectTrigger>
                <SelectContent>
                     <SelectItem value="A ser Lido">A ser Lido</SelectItem>
                    <SelectItem value="Lendo">Lendo</SelectItem>
                    <SelectItem value="Finalizado">Finalizado</SelectItem>
                </SelectContent>
             </Select>
          </div>

 {/* Gênero e Avaliação */}
         <div className="flex gap-4">
            <div className="space-y-2 flex-1">
                <Label htmlFor="genero">Gênero</Label>
                <Input id="genero" placeholder="Fantasia, Científica, etc." value={genero} onChange={(e) => setGenero(e.target.value)} />
            </div>
            <div className="space-y-2 flex-1">
                  <Label htmlFor="avaliacao">Avaliação (1-5)</Label>
                  <Input 
                 id="avaliacao" type="number" placeholder="4" value={avaliacao} min="1" max="5" 
                 onChange={(e) => handleNumberChange(setAvaliacao, e.target.value)} 
                />
           </div>
         </div>

         {/* SINOPSE */}
        <div className="space-y-2">
            <Label htmlFor="synopsis">Sinopse</Label>
            <Textarea 
                id="synopsis" placeholder="Breve resumo do livro..." value={synopsis} 
                onChange={(e) => setSynopsis(e.target.value)} rows={3} 
            />
        </div>

         {/* ISBN */}
         <div className="space-y-2">
           <Label htmlFor="isbn">ISBN</Label>
               <Input 
                id="isbn" 
                placeholder="Ex: 978-8543105741" 
                value={isbn} 
                onChange={(e) => setIsbn(e.target.value)} 
            />
         </div>

        <div className="space-y-2">
             <Label htmlFor="notas">Notas Pessoais</Label>
             <Textarea 
              id="notas" placeholder="Minhas impressões sobre o livro..." value={notas} 
              onChange={(e) => setNotas(e.target.value)} rows={4} 
             />
         </div>

        {/* Botão de Envio */}
        <Button type="submit" className="w-full">
         Cadastrar Livro
        </Button>
    </form>
  </main>
 );
}