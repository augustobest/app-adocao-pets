"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Heart, ArrowLeft, MapPin, Calendar, Plus } from "lucide-react";

// Dados iniciais de pets perdidos/achados
const initialPets = [
  {
    id: 1,
    nome: "Rex",
    tipo: "Cachorro",
    status: "Perdido",
    local: "Bairro Centro, próximo ao parque",
    data: "15/12/2024",
    descricao: "Cachorro de porte médio, cor marrom, com coleira azul. Muito dócil.",
    imagem: "https://images.unsplash.com/photo-1561037404-61cd46aa615b?w=400&h=400&fit=crop",
    contato: "(11) 98765-4321",
  },
  {
    id: 2,
    nome: "Desconhecido",
    tipo: "Gato",
    status: "Achado",
    local: "Rua das Flores, 123",
    data: "18/12/2024",
    descricao: "Gato cinza encontrado na rua, aparenta estar bem cuidado. Sem coleira.",
    imagem: "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?w=400&h=400&fit=crop",
    contato: "(11) 91234-5678",
  },
  {
    id: 3,
    nome: "Mel",
    tipo: "Cachorro",
    status: "Perdido",
    local: "Avenida Principal, próximo ao mercado",
    data: "20/12/2024",
    descricao: "Cachorrinha pequena, cor caramelo, muito assustada. Responde por Mel.",
    imagem: "https://images.unsplash.com/photo-1477884213360-7e9d7dcc1e48?w=400&h=400&fit=crop",
    contato: "(11) 99876-5432",
  },
  {
    id: 4,
    nome: "Desconhecido",
    tipo: "Gato",
    status: "Achado",
    local: "Praça da Matriz",
    data: "22/12/2024",
    descricao: "Gato laranja achado ferido, já foi levado ao veterinário. Procurando dono.",
    imagem: "https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?w=400&h=400&fit=crop",
    contato: "(11) 97654-3210",
  },
];

export default function AchadosPerdidosPage() {
  const router = useRouter();
  const [pets, setPets] = useState(initialPets);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    nome: "",
    tipo: "Cachorro",
    status: "Perdido",
    local: "",
    data: "",
    descricao: "",
    imagem: "",
    contato: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newPet = {
      id: pets.length + 1,
      ...formData,
    };
    setPets([newPet, ...pets]);
    setIsDialogOpen(false);
    setFormData({
      nome: "",
      tipo: "Cachorro",
      status: "Perdido",
      local: "",
      data: "",
      descricao: "",
      imagem: "",
      contato: "",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 sm:py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => router.push("/pets")}
                className="hover:bg-blue-100"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
                    Achados e Perdidos
                  </h1>
                  <p className="text-sm text-gray-600">
                    Ajude a reunir pets com suas famílias
                  </p>
                </div>
              </div>
            </div>

            {/* Botão para adicionar novo post */}
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white shadow-lg">
                  <Plus className="w-4 h-4 mr-2" />
                  <span className="hidden sm:inline">Adicionar Post</span>
                  <span className="sm:hidden">Post</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold">
                    Adicionar Pet Perdido/Achado
                  </DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="nome">Nome do Pet</Label>
                      <Input
                        id="nome"
                        placeholder="Ex: Rex (ou 'Desconhecido')"
                        value={formData.nome}
                        onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="tipo">Tipo</Label>
                      <select
                        id="tipo"
                        className="w-full h-10 px-3 rounded-md border border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                        value={formData.tipo}
                        onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}
                        required
                      >
                        <option value="Cachorro">Cachorro</option>
                        <option value="Gato">Gato</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="status">Status</Label>
                      <select
                        id="status"
                        className="w-full h-10 px-3 rounded-md border border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                        value={formData.status}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                        required
                      >
                        <option value="Perdido">Perdido</option>
                        <option value="Achado">Achado</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="data">Data</Label>
                      <Input
                        id="data"
                        type="text"
                        placeholder="Ex: 25/12/2024"
                        value={formData.data}
                        onChange={(e) => setFormData({ ...formData, data: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="local">Local</Label>
                    <Input
                      id="local"
                      placeholder="Ex: Bairro Centro, próximo ao parque"
                      value={formData.local}
                      onChange={(e) => setFormData({ ...formData, local: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="descricao">Descrição</Label>
                    <Textarea
                      id="descricao"
                      placeholder="Descreva características do pet, como foi perdido/achado..."
                      value={formData.descricao}
                      onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
                      required
                      rows={4}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="imagem">URL da Foto</Label>
                    <Input
                      id="imagem"
                      type="url"
                      placeholder="https://exemplo.com/foto.jpg"
                      value={formData.imagem}
                      onChange={(e) => setFormData({ ...formData, imagem: e.target.value })}
                      required
                    />
                    <p className="text-xs text-gray-500">
                      Cole o link de uma foto do pet (Unsplash, Imgur, etc)
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contato">Contato (WhatsApp)</Label>
                    <Input
                      id="contato"
                      type="tel"
                      placeholder="(00) 00000-0000"
                      value={formData.contato}
                      onChange={(e) => setFormData({ ...formData, contato: e.target.value })}
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold h-12"
                  >
                    Publicar
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>

      {/* Navegação entre abas */}
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex gap-2 bg-white/60 backdrop-blur-sm rounded-lg p-2 w-fit">
          <Button
            variant="ghost"
            onClick={() => router.push("/pets")}
            className="hover:bg-pink-100"
          >
            Pets Disponíveis
          </Button>
          <Button
            className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white"
          >
            Achados e Perdidos
          </Button>
        </div>
      </div>

      {/* Lista de Pets Perdidos/Achados */}
      <div className="max-w-6xl mx-auto px-4 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {pets.map((pet) => (
            <Card
              key={pet.id}
              className="overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105 bg-white/90 backdrop-blur-sm"
            >
              {/* Imagem do Pet */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={pet.imagem}
                  alt={pet.nome}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
                <Badge
                  className={`absolute top-4 left-4 ${
                    pet.status === "Perdido"
                      ? "bg-red-500 hover:bg-red-600"
                      : "bg-green-500 hover:bg-green-600"
                  } text-white`}
                >
                  {pet.status}
                </Badge>
                <Badge
                  className="absolute top-4 right-4 bg-white/90 text-gray-900 hover:bg-white"
                >
                  {pet.tipo}
                </Badge>
              </div>

              {/* Informações do Pet */}
              <div className="p-5 space-y-3">
                <h3 className="text-xl font-bold text-gray-900">{pet.nome}</h3>

                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-2 text-gray-700">
                    <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-blue-600" />
                    <span>{pet.local}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-4 h-4 flex-shrink-0 text-blue-600" />
                    <span>{pet.data}</span>
                  </div>
                </div>

                <p className="text-gray-700 text-sm line-clamp-3">
                  {pet.descricao}
                </p>

                <Button
                  className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold"
                  onClick={() => window.open(`https://wa.me/55${pet.contato.replace(/\D/g, "")}`, "_blank")}
                >
                  Entrar em Contato
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
