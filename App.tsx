import React, { useState } from 'react';

const App = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Agendamento confirmado! Entraremos em contato em breve.');
    setFormData({ name: '', email: '', phone: '' });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* HERO SECTION */}
      <section className="relative h-screen bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white"></div>

        <div className="absolute top-8 left-8 text-2xl font-bold text-white z-10">
          <span className="text-white font-bold">COMVIVA</span>
          <br />
          <span className="text-sm font-normal">OBRAS EM ANDAMENTO</span>
        </div>

        <div className="absolute top-32 left-8 bg-pink-600 text-white px-4 py-2 rounded-full text-sm font-semibold z-10">
          OBRAS EM ANDAMENTO
        </div>

        <div className="relative max-w-7xl mx-auto h-full flex items-center justify-between px-6 z-20">
          <div className="flex-1">
            <h1 className="text-6xl font-bold text-white mb-6 leading-tight">
              Chegou a sua vez de viver bem em Paulinia
            </h1>
            <p className="text-xl text-white mb-8 font-light">
              Lotes a partir de 200m2 | Mais de 20 mil m2 de lazer | Comunidade
              engajada
            </p>
            <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-12 text-lg rounded-lg transition shadow-lg">
              Agendar Visita
            </button>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-gray-900 mb-16 text-center">
            Sobre o Projeto
          </h2>

          <div className="grid grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-xl border border-blue-200">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center mb-6">
                <span className="text-3xl">🏘️</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Lotes Residenciais
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Espacos diversos para morar, trabalhar e empreender.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-xl border border-purple-200">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-600 rounded-lg flex items-center justify-center mb-6">
                <span className="text-3xl">📐</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Projeto Arquitetonico
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Ganhe projeto gratis com Planta Pronta.
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-teal-50 p-8 rounded-xl border border-green-200">
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-teal-600 rounded-lg flex items-center justify-center mb-6">
                <span className="text-3xl">📍</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Localizacao
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Posicionamento estrategico em Paulinia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AMENITIES SECTION */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">
            Mais de 20 Mil m² de Lazer
          </h2>
          <p className="text-center text-gray-600 mb-16 text-lg">
            Distribuidos em 10 Pracas Tematicas
          </p>

          <div className="grid grid-cols-4 gap-6">
            <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition">
              <div className="h-40 bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center">
                <span className="text-6xl">⚽</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Praca Centralidade
                </h3>
                <p className="text-gray-600 text-sm">
                  Area de lazer central para toda comunidade
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition">
              <div className="h-40 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                <span className="text-6xl">🏐</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Arena Beach
                </h3>
                <p className="text-gray-600 text-sm">
                  Espaco para esportes e pratica de atividades
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition">
              <div className="h-40 bg-gradient-to-br from-green-400 to-teal-600 flex items-center justify-center">
                <span className="text-6xl">🌳</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Praca Aromas
                </h3>
                <p className="text-gray-600 text-sm">
                  Jardim com aromaticas e plantas ornamentais
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition">
              <div className="h-40 bg-gradient-to-br from-orange-400 to-amber-600 flex items-center justify-center">
                <span className="text-6xl">🐕</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Pet Space
                </h3>
                <p className="text-gray-600 text-sm">
                  Area dedicada para seus pets brincar
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FORM SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">
            Agende Sua Visita Agora
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">
            Preencha o formulario e nossa equipe entrara em contato
          </p>

          <form
            onSubmit={handleSubmit}
            className="bg-gradient-to-br from-gray-50 to-gray-100 p-10 rounded-xl shadow-lg"
          >
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">
                Seu Nome
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Digite seu nome"
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-200"
              />
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">
                Seu Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="seu@email.com"
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-200"
              />
            </div>

            <div className="mb-8">
              <label className="block text-gray-700 font-semibold mb-2">
                Seu Telefone
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="(19) 97129-7750"
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-200"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold py-4 px-6 rounded-lg transition transform hover:scale-105 shadow-lg text-lg"
            >
              Confirmar Agendamento
            </button>
          </form>
        </div>
      </section>

      {/* ABOUT COMPANY SECTION */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 gap-12 mb-12">
            <div>
              <h3 className="text-3xl font-bold mb-4">Comviva-Paulinia</h3>
              <p className="text-gray-300 leading-relaxed">
                Mais que um loteamento, uma comunidade para voce viver bem.
              </p>
            </div>
            <div>
              <h3 className="text-3xl font-bold mb-4">Contato</h3>
              <p className="text-gray-300 mb-2">
                📧 contato@comvivapaulinia.com.br
              </p>
              <p className="text-gray-300 mb-2">📱 (19) 97129-7750</p>
              <p className="text-gray-300">📍 Av. Jose Puccinelli, 1931</p>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8">
            <h3 className="text-2xl font-bold mb-6">Links Uteis</h3>
            <ul className="flex gap-6">
              <li>
                <a
                  href="#"
                  className="text-pink-400 hover:text-pink-300 transition"
                >
                  Politica de Privacidade
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-pink-400 hover:text-pink-300 transition"
                >
                  Termos de Uso
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-400 py-8 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center mb-4">
            <p className="text-sm">
              © 2025 Comviva-Paulinia. Todos os direitos reservados.
            </p>
            <p className="text-sm font-semibold text-white">
              REALIZADO POR: BRA Negocios Imobiliarios
            </p>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <div className="fixed bottom-8 right-8 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full flex items-center justify-center cursor-pointer shadow-lg transition transform hover:scale-110">
        <span className="text-2xl">💬</span>
      </div>
    </div>
  );
};

export default App;
