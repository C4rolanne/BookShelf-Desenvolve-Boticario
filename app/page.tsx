import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";



export default function DashboardPage() {
  // Dashboard 
  const stats = {
    totalLivros: 0,
    lendoAgora: 0,
    finalizados: 0,
    paginasLidas: 0,
  };

  return (
    <main className="max-w-4xl mx-auto px-4 py-10">
    
     

       <h1 className="text-3xl font-bold mb-8 text-center">Dashboard da Biblioteca</h1>
       
      
     
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <Card>
          <CardHeader>
            <CardTitle>Total de livros</CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-4xl font-bold">{stats.totalLivros}</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Lendo atualmente</CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-4xl font-bold">{stats.lendoAgora}</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Finalizados</CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-4xl font-bold">{stats.finalizados}</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Páginas lidas</CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-4xl font-bold">{stats.paginasLidas}</span>
          </CardContent>
        </Card>
      </section>

      <nav className="flex flex-wrap justify-center gap-4">
        <Link href="/livros">
          <Button variant="default">Ver Livros</Button>
        </Link>
        <Link href="/livros/adicionar">
          <Button variant="outline">Adicionar Livro</Button>
        </Link>
        <Link href="/perfil">
          <Button variant="outline">Meu Perfil</Button>
        </Link>
      </nav>
    </main>
  );
}