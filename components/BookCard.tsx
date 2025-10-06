import React from 'react';
import Link from 'next/link';


import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge"; 


import { Livro } from '@/lib/data'; 
import { RatingStars } from './RatingStars'; 

interface BookCardProps {
  livro: Livro;
}


export function BookCard({ livro }: BookCardProps) {
  const fallbackImage = "/placeholder-book.png"; 

  return (
    <Card className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
      
     {/* Capa do Livro */}
      <div className="relative h-60 w-full flex items-center justify-center">
        <img 
          src={livro.coverUrl}
          alt={`Capa do livro ${livro.titulo}`}
          className="max-w-[100%] max-h-full"
          style={{ objectFit: 'contain'}} // preenche o espaço da img
        />
      </div>

      {/* Título, Autor, Ano */}
      <CardHeader className="pt-4 pb-2">
        <CardTitle className="text-lg line-clamp-2">{livro.titulo}</CardTitle>
        <CardDescription className="text-sm">Por: {livro.autor} ({livro.ano})</CardDescription>
      </CardHeader>

      {/*  Avaliação (Estrelas) e Gênero (Badge) */}
      <CardContent className="flex-grow pt-2 pb-3 space-y-2">
        <RatingStars avaliacao={livro.rating} />
        
        <Badge variant="secondary" className="text-xs font-medium">
          {livro.genero}
        </Badge>
      </CardContent>

      {/* Botões de Ação */}
      <CardFooter className="flex flex-col gap-2 p-4 pt-0">
        <Link href={`/livros/${livro.id}`} className="w-full">
          <Button size="sm" variant="default" className="w-full">Visualizar</Button>
        </Link>
        
        <div className="flex gap-2 w-full">
          <Button size="sm" variant="outline" className="flex-1">Editar</Button>
          <Button size="sm" variant="destructive" className="flex-1">Excluir</Button>
        </div>
      </CardFooter>
    </Card>
  );
}