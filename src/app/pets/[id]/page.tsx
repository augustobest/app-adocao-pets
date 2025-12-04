"use client";

import { useRouter, useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Heart, MapPin, Calendar, Ruler, Palette } from "lucide-react";

// Dados completos dos pets (mesmo array da página anterior)
const petsData = [
  {
    id: 1,
    nome: "Luna",
    tipo: "Gato",
    idade: "2 anos",
    sexo: "Fêmea",
    porte: "Pequeno",
    cor: "Laranja",
    peso: "3.5 kg",
    localizacao: "São Paulo, SP",
    descricaoCompleta: "Luna é uma gatinha extremamente carinhosa que adora ficar no colo e receber carinho. Ela é muito brincalhona e adora brinquedos com penas e bolinhas. É perfeita para apartamento, pois é calma e se adapta facilmente a ambientes pequenos. Luna já está castrada, vacinada e vermifugada. Ela convive bem com outros gatos e é muito sociável. Procura uma família que possa dar muito amor e atenção para ela.",
    caracteristicas: [
      "Castrada e vacinada",
      "Vermifugada",
      "Sociável com outros gatos",
      "Ideal para apartamento",
      "Muito carinhosa",
      "Brincalhona"
    ],
    imagens: [
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1529778873920-4da4926a72c2?w=800&h=600&fit=crop",
    ],
  },
  {
    id: 2,
    nome: "Thor",
    tipo: "Cachorro",
    idade: "3 anos",
    sexo: "Macho",
    porte: "Grande",
    cor: "Caramelo",
    peso: "28 kg",
    localizacao: "Rio de Janeiro, RJ",
    descricaoCompleta: "Thor é um cachorro incrível, muito dócil e protetor. Ele adora crianças e é extremamente paciente com elas. Apesar do porte grande, é muito gentil e carinhoso. Thor precisa de espaço para correr e se exercitar diariamente. Ele já está castrado, vacinado e vermifugado. É obediente e responde bem a comandos básicos. Thor seria perfeito para uma família com quintal ou que goste de atividades ao ar livre.",
    caracteristicas: [
      "Castrado e vacinado",
      "Ótimo com crianças",
      "Obediente",
      "Precisa de espaço",
      "Protetor da família",
      "Adora atividades ao ar livre"
    ],
    imagens: [
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1552053831-71594a27632d?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=800&h=600&fit=crop",
    ],
  },
  {
    id: 3,
    nome: "Mia",
    tipo: "Gato",
    idade: "1 ano",
    sexo: "Fêmea",
    porte: "Pequeno",
    cor: "Cinza",
    peso: "3 kg",
    localizacao: "Belo Horizonte, MG",
    descricaoCompleta: "Mia é uma gatinha jovem, curiosa e cheia de energia. Ela adora explorar cada cantinho da casa e é muito inteligente. Apesar de independente, Mia é extremamente amorosa e gosta de fazer companhia. Ela já está castrada e com todas as vacinas em dia. Mia se adapta bem a diferentes ambientes e convive tranquilamente com outros pets. É perfeita para quem busca uma companheira alegre e carinhosa.",
    caracteristicas: [
      "Castrada e vacinada",
      "Muito inteligente",
      "Curiosa e exploradora",
      "Convive com outros pets",
      "Independente mas carinhosa",
      "Adaptável"
    ],
    imagens: [
      "https://images.unsplash.com/photo-1573865526739-10c1dd7e1cb8?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1529778873920-4da4926a72c2?w=800&h=600&fit=crop",
    ],
  },
  {
    id: 4,
    nome: "Buddy",
    tipo: "Cachorro",
    idade: "5 anos",
    sexo: "Macho",
    porte: "Médio",
    cor: "Preto e Branco",
    peso: "15 kg",
    localizacao: "Curitiba, PR",
    descricaoCompleta: "Buddy é um cachorro maduro, calmo e extremamente companheiro. Ele é perfeito para quem busca tranquilidade e uma companhia fiel. Buddy já foi adestrado e conhece comandos básicos como sentar, deitar e ficar. É muito obediente e gosta de rotina. Ideal para pessoas que trabalham em casa ou aposentados. Ele adora passeios tranquilos e é muito educado com outros animais e pessoas.",
    caracteristicas: [
      "Adestrado",
      "Calmo e tranquilo",
      "Obediente",
      "Ideal para rotina",
      "Educado com todos",
      "Companheiro fiel"
    ],
    imagens: [
      "https://images.unsplash.com/photo-1552053831-71594a27632d?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=800&h=600&fit=crop",
    ],
  },
  {
    id: 5,
    nome: "Nina",
    tipo: "Gato",
    idade: "4 meses",
    sexo: "Fêmea",
    porte: "Pequeno",
    cor: "Branco e Preto",
    peso: "1.5 kg",
    localizacao: "Porto Alegre, RS",
    descricaoCompleta: "Nina é uma filhote adorável, super ativa e brincalhona. Ela está na fase de descobrir o mundo e adora brincar com tudo que vê pela frente. Nina precisa de uma família que tenha tempo e disposição para brincar e educar. Ela já está com as primeiras vacinas e será castrada quando atingir a idade adequada. É perfeita para quem quer acompanhar o crescimento de um pet desde filhote.",
    caracteristicas: [
      "Filhote",
      "Muito brincalhona",
      "Vacinada",
      "Energética",
      "Precisa de atenção",
      "Sociável"
    ],
    imagens: [
      "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1573865526739-10c1dd7e1cb8?w=800&h=600&fit=crop",
    ],
  },
  {
    id: 6,
    nome: "Max",
    tipo: "Cachorro",
    idade: "2 anos",
    sexo: "Macho",
    porte: "Pequeno",
    cor: "Marrom",
    peso: "8 kg",
    localizacao: "Brasília, DF",
    descricaoCompleta: "Max é um cachorrinho cheio de energia e alegria. Ele adora brincar, correr e fazer novos amigos. É perfeito para famílias ativas que gostam de passeios e atividades ao ar livre. Max é muito sociável e se dá bem com crianças e outros animais. Ele já está castrado, vacinado e vermifugado. Apesar de pequeno, tem muita disposição e precisa de exercícios diários.",
    caracteristicas: [
      "Castrado e vacinado",
      "Muito energético",
      "Sociável",
      "Ótimo com crianças",
      "Adora passear",
      "Brincalhão"
    ],
    imagens: [
      "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1552053831-71594a27632d?w=800&h=600&fit=crop",
    ],
  },
  {
    id: 7,
    nome: "Bella",
    tipo: "Cachorro",
    idade: "6 meses",
    sexo: "Fêmea",
    porte: "Médio",
    cor: "Dourado",
    peso: "10 kg",
    localizacao: "Salvador, BA",
    descricaoCompleta: "Bella é uma filhote dócil e muito obediente. Ela aprende comandos rapidamente e é muito inteligente. Perfeita para quem está adotando pela primeira vez, pois é fácil de educar e muito carinhosa. Bella adora brincar mas também gosta de momentos de carinho e colo. Ela já está com as vacinas em dia e será castrada quando atingir a idade adequada. É uma companheira ideal para qualquer tipo de família.",
    caracteristicas: [
      "Filhote",
      "Muito inteligente",
      "Fácil de educar",
      "Dócil e carinhosa",
      "Vacinada",
      "Ideal para primeira adoção"
    ],
    imagens: [
      "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&h=600&fit=crop",
    ],
  },
  {
    id: 8,
    nome: "Simba",
    tipo: "Gato",
    idade: "3 anos",
    sexo: "Macho",
    porte: "Médio",
    cor: "Laranja",
    peso: "5 kg",
    localizacao: "Fortaleza, CE",
    descricaoCompleta: "Simba é um gato majestoso e tranquilo. Ele adora observar o mundo pela janela e é muito contemplativo. Apesar de parecer sério, é extremamente carinhoso com quem conhece. Simba é perfeito para quem busca um companheiro calmo e independente. Ele já está castrado, vacinado e vermifugado. Gosta de rotina e se adapta bem a ambientes tranquilos. É ideal para pessoas que trabalham fora, pois é muito independente.",
    caracteristicas: [
      "Castrado e vacinado",
      "Tranquilo e calmo",
      "Independente",
      "Carinhoso",
      "Gosta de rotina",
      "Ideal para quem trabalha fora"
    ],
    imagens: [
      "https://images.unsplash.com/photo-1529778873920-4da4926a72c2?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1573865526739-10c1dd7e1cb8?w=800&h=600&fit=crop",
    ],
  },
];

export default function PetDetailPage() {
  const router = useRouter();
  const params = useParams();
  const petId = parseInt(params.id as string);
  
  const pet = petsData.find(p => p.id === petId);

  if (!pet) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-600">Pet não encontrado</p>
      </div>
    );
  }

  const handleWhatsAppClick = () => {
    // Link do WhatsApp será configurado pelo usuário
    const mensagem = encodeURIComponent(
      `Olá! Tenho interesse em adotar o(a) ${pet.nome}. Gostaria de mais informações.`
    );
    // Substitua o número abaixo pelo número de WhatsApp desejado
    const numeroWhatsApp = "5511999999999"; // CONFIGURAR AQUI
    window.open(`https://wa.me/${numeroWhatsApp}?text=${mensagem}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 sm:py-6">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.push("/pets")}
              className="hover:bg-pink-100"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
                {pet.nome}
              </h1>
              <p className="text-sm text-gray-600">
                Conheça mais sobre este pet
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Galeria de Fotos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {pet.imagens.map((imagem, index) => (
            <div
              key={index}
              className={`relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 ${
                index === 0 ? "md:col-span-2 md:row-span-2 h-96 md:h-full" : "h-48"
              }`}
            >
              <img
                src={imagem}
                alt={`${pet.nome} - Foto ${index + 1}`}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Informações Principais */}
          <div className="lg:col-span-2 space-y-6">
            {/* Card Principal */}
            <Card className="p-6 sm:p-8 bg-white/90 backdrop-blur-sm">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
                    {pet.nome}
                  </h2>
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span>{pet.localizacao}</span>
                  </div>
                </div>
                <Heart className="w-8 h-8 text-pink-500 hover:fill-pink-500 transition-all cursor-pointer" />
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                <Badge className="bg-pink-100 text-pink-700 hover:bg-pink-200">
                  <Calendar className="w-3 h-3 mr-1" />
                  {pet.idade}
                </Badge>
                <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200">
                  {pet.sexo}
                </Badge>
                <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-200">
                  <Ruler className="w-3 h-3 mr-1" />
                  Porte {pet.porte}
                </Badge>
                <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-200">
                  <Palette className="w-3 h-3 mr-1" />
                  {pet.cor}
                </Badge>
                <Badge className="bg-green-100 text-green-700 hover:bg-green-200">
                  {pet.peso}
                </Badge>
              </div>

              <div className="prose prose-lg max-w-none">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Sobre {pet.nome}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {pet.descricaoCompleta}
                </p>
              </div>
            </Card>

            {/* Características */}
            <Card className="p-6 sm:p-8 bg-white/90 backdrop-blur-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Características
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {pet.caracteristicas.map((caracteristica, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 p-3 bg-gradient-to-r from-pink-50 to-orange-50 rounded-lg"
                  >
                    <div className="w-2 h-2 bg-gradient-to-r from-pink-500 to-orange-500 rounded-full"></div>
                    <span className="text-gray-700">{caracteristica}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar - Ação de Adoção */}
          <div className="lg:col-span-1">
            <Card className="p-6 bg-white/90 backdrop-blur-sm sticky top-24">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-white fill-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Adote {pet.nome}
                </h3>
                <p className="text-gray-600 text-sm">
                  Dê um lar cheio de amor para este pet especial
                </p>
              </div>

              <div className="space-y-4 mb-6">
                <div className="p-4 bg-gradient-to-r from-pink-50 to-orange-50 rounded-lg">
                  <p className="text-sm text-gray-700 text-center">
                    <strong>Processo rápido e seguro</strong>
                    <br />
                    Entre em contato pelo WhatsApp e inicie o processo de adoção
                  </p>
                </div>
              </div>

              <Button
                onClick={handleWhatsAppClick}
                className="w-full h-14 bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-600 hover:to-orange-600 text-white font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <Heart className="w-5 h-5 mr-2 fill-white" />
                Adote Aqui
              </Button>

              <p className="text-xs text-gray-500 text-center mt-4">
                Você será redirecionado para o WhatsApp
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
