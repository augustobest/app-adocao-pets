"use client";

import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, ArrowLeft } from "lucide-react";

// Dados dos pets disponíveis para adoção
const pets = [
  {
    id: 1,
    nome: "Luna",
    tipo: "Gato",
    idade: "2 anos",
    sexo: "Fêmea",
    porte: "Pequeno",
    descricao: "Gatinha carinhosa e brincalhona, adora colo e carinho. Perfeita para apartamento.",
    imagem: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=400&fit=crop",
    cor: "Laranja",
  },
  {
    id: 2,
    nome: "Thor",
    tipo: "Cachorro",
    idade: "3 anos",
    sexo: "Macho",
    porte: "Grande",
    descricao: "Cachorro dócil e protetor, ótimo com crianças. Precisa de espaço para correr.",
    imagem: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=400&fit=crop",
    cor: "Caramelo",
  },
  {
    id: 3,
    nome: "Mia",
    tipo: "Gato",
    idade: "1 ano",
    sexo: "Fêmea",
    porte: "Pequeno",
    descricao: "Gatinha curiosa e independente, mas muito amorosa. Castrada e vacinada.",
    imagem: "https://images.unsplash.com/photo-1573865526739-10c1dd7e1cb8?w=400&h=400&fit=crop",
    cor: "Cinza",
  },
  {
    id: 4,
    nome: "Buddy",
    tipo: "Cachorro",
    idade: "5 anos",
    sexo: "Macho",
    porte: "Médio",
    descricao: "Cachorro calmo e companheiro, ideal para quem busca tranquilidade. Já adestrado.",
    imagem: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=400&fit=crop",
    cor: "Preto e Branco",
  },
  {
    id: 5,
    nome: "Nina",
    tipo: "Gato",
    idade: "4 meses",
    sexo: "Fêmea",
    porte: "Pequeno",
    descricao: "Filhote super ativa e brincalhona. Precisa de atenção e muito amor.",
    imagem: "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&h=400&fit=crop",
    cor: "Branco e Preto",
  },
  {
    id: 6,
    nome: "Max",
    tipo: "Cachorro",
    idade: "2 anos",
    sexo: "Macho",
    porte: "Pequeno",
    descricao: "Cachorrinho alegre e energético, perfeito para famílias ativas. Adora passear.",
    imagem: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400&h=400&fit=crop",
    cor: "Marrom",
  },
  {
    id: 7,
    nome: "Bella",
    tipo: "Cachorro",
    idade: "6 meses",
    sexo: "Fêmea",
    porte: "Médio",
    descricao: "Filhote dócil e obediente, aprende rápido. Ótima para primeira adoção.",
    imagem: "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=400&h=400&fit=crop",
    cor: "Dourado",
  },
  {
    id: 8,
    nome: "Simba",
    tipo: "Gato",
    idade: "3 anos",
    sexo: "Macho",
    porte: "Médio",
    descricao: "Gato majestoso e tranquilo, gosta de observar pela janela. Muito carinhoso.",
    imagem: "https://images.unsplash.com/photo-1529778873920-4da4926a72c2?w=400&h=400&fit=crop",
    cor: "Laranja",
  },
];

export default function PetsPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 sm:py-6">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.push("/")}
              className="hover:bg-pink-100"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-orange-500 rounded-full flex items-center justify-center">
                <Heart className="w-5 h-5 text-white fill-white" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
                  Pets Disponíveis
                </h1>
                <p className="text-sm text-gray-600">
                  Escolha seu novo melhor amigo
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navegação entre abas */}
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex gap-2 bg-white/60 backdrop-blur-sm rounded-lg p-2 w-fit">
          <Button
            className="bg-gradient-to-r from-pink-500 to-orange-500 text-white"
          >
            Pets Disponíveis
          </Button>
          <Button
            variant="ghost"
            onClick={() => router.push("/achados-perdidos")}
            className="hover:bg-blue-100"
          >
            Achados e Perdidos
          </Button>
        </div>
      </div>

      {/* Lista de Pets */}
      <div className="max-w-6xl mx-auto px-4 pb-8">
        <div className="space-y-6">
          {pets.map((pet) => (
            <Card
              key={pet.id}
              className="overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] cursor-pointer bg-white/90 backdrop-blur-sm"
              onClick={() => router.push(`/pets/${pet.id}`)}
            >
              <div className="flex flex-col sm:flex-row">
                {/* Imagem do Pet */}
                <div className="w-full sm:w-64 h-64 sm:h-auto relative overflow-hidden">
                  <img
                    src={pet.imagem}
                    alt={pet.nome}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                  <Badge
                    className="absolute top-4 left-4 bg-white/90 text-gray-900 hover:bg-white"
                  >
                    {pet.tipo}
                  </Badge>
                </div>

                {/* Informações do Pet */}
                <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between mb-3">
                      <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                        {pet.nome}
                      </h2>
                      <Heart className="w-6 h-6 text-pink-500 hover:fill-pink-500 transition-all cursor-pointer" />
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="secondary" className="bg-pink-100 text-pink-700">
                        {pet.idade}
                      </Badge>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                        {pet.sexo}
                      </Badge>
                      <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                        Porte {pet.porte}
                      </Badge>
                      <Badge variant="secondary" className="bg-orange-100 text-orange-700">
                        {pet.cor}
                      </Badge>
                    </div>

                    <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-4">
                      {pet.descricao}
                    </p>
                  </div>

                  <Button
                    className="w-full sm:w-auto bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-600 hover:to-orange-600 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                    onClick={(e) => {
                      e.stopPropagation();
                      router.push(`/pets/${pet.id}`);
                    }}
                  >
                    Ver Detalhes
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
