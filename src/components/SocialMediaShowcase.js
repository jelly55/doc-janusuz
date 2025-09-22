import React, { useState } from 'react';
import { Instagram, Facebook, Youtube, Phone, MapPin, Clock, Users, Heart, MessageCircle, Share, Bookmark, MoreHorizontal, Play, Calendar, Eye } from 'lucide-react';

const SocialMediaShowcase = () => {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  return (
    <section id="social-media" className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex flex-col relative overflow-hidden">
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        {/* Main floating blobs */}
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-gradient-to-br from-blue-300/20 to-cyan-200/15 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-gradient-to-br from-indigo-300/20 to-purple-200/15 rounded-full blur-3xl animate-float-slower"></div>
        <div className="absolute top-1/3 -right-16 w-48 h-48 bg-gradient-to-br from-pink-200/15 to-rose-300/20 rounded-full blur-2xl animate-float-reverse"></div>
        <div className="absolute bottom-1/4 -left-12 w-56 h-56 bg-gradient-to-br from-emerald-200/20 to-teal-300/15 rounded-full blur-2xl animate-float-diagonal"></div>
        
        {/* Medical themed floating icons */}
        <div className="absolute top-16 left-1/4 animate-float-icons opacity-10">
          <Heart className="w-8 h-8 text-pink-400" />
        </div>
        <div className="absolute top-1/2 right-1/4 animate-float-icons-delayed opacity-10">
          <Eye className="w-10 h-10 text-blue-400" />
        </div>
        <div className="absolute bottom-1/3 left-1/3 animate-float-icons-slow opacity-10">
          <Users className="w-6 h-6 text-indigo-400" />
        </div>
        <div className="absolute top-1/4 right-1/3 animate-float-icons opacity-10">
          <Instagram className="w-9 h-9 text-orange-400" />
        </div>
        <div className="absolute bottom-1/2 left-1/5 animate-float-icons-delayed opacity-10">
          <Facebook className="w-7 h-7 text-blue-500" />
        </div>
        
        {/* Animated gradient orbs */}
        <div className="absolute top-1/4 left-1/2 w-24 h-24 bg-gradient-to-r from-blue-400/15 to-transparent rounded-full animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/2 w-20 h-20 bg-gradient-to-r from-purple-400/15 to-transparent rounded-full animate-pulse-slower"></div>
        <div className="absolute top-1/3 left-1/6 w-16 h-16 bg-gradient-to-r from-cyan-400/20 to-transparent rounded-full animate-pulse-fast"></div>
        
        {/* Geometric shapes */}
        <div className="absolute top-1/3 left-1/5 w-12 h-12 rotate-45 bg-gradient-to-br from-blue-300/10 to-cyan-300/8 animate-spin-slow"></div>
        <div className="absolute bottom-1/2 right-1/5 w-8 h-8 rotate-12 bg-gradient-to-br from-indigo-300/10 to-purple-300/8 animate-bounce-slow"></div>
        <div className="absolute top-2/3 left-1/4 w-10 h-10 bg-gradient-to-br from-emerald-300/10 to-teal-300/8 animate-wiggle"></div>
        
        {/* Particle effects */}
        <div className="absolute inset-0">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1.5 h-1.5 bg-blue-400/20 rounded-full animate-twinkle"
              style={{
                left: `${8 + (i * 8)}%`,
                top: `${12 + (i * 7)}%`,
                animationDelay: `${i * 0.4}s`,
                animationDuration: `${2 + (i * 0.2)}s`
              }}
            />
          ))}
        </div>
        
        {/* Wave animations */}
        <div className="absolute bottom-0 left-0 right-0 h-24">
          <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-r from-blue-200/10 via-indigo-200/15 to-purple-200/10 animate-wave opacity-20"></div>
          <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-r from-cyan-200/8 via-blue-200/10 to-indigo-200/8 animate-wave-delayed opacity-15"></div>
        </div>
        
        {/* Social media themed elements */}
        <div className="absolute top-1/5 right-1/6 animate-social-bounce opacity-8">
          <div className="w-6 h-6 bg-gradient-to-br from-pink-400 to-orange-400 rounded-lg flex items-center justify-center">
            <Heart className="w-3 h-3 text-white" />
          </div>
        </div>
        <div className="absolute bottom-1/5 left-1/7 animate-social-bounce-delayed opacity-8">
          <div className="w-5 h-5 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
            <MessageCircle className="w-2.5 h-2.5 text-white" />
          </div>
        </div>
        
        {/* Connecting lines animation */}
        <svg className="absolute inset-0 w-full h-full opacity-3">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <path 
            d="M100,100 Q300,200 500,150 T900,200" 
            stroke="url(#lineGradient)" 
            strokeWidth="2" 
            fill="none"
            className="animate-draw-line"
          />
          <path 
            d="M200,300 Q400,150 600,250 T1000,200" 
            stroke="url(#lineGradient)" 
            strokeWidth="1" 
            fill="none"
            className="animate-draw-line-delayed"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10 py-8">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-4">
            <Users className="w-6 h-6 text-blue-600" />
          </div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-3">
            Sprawdź moje media społecznościowe!
          </h1>
          <p className="text-base text-gray-600 max-w-xl mx-auto">
            Śledź najnowsze informacje, porady medyczne i historie pacjentów
          </p>
        </div>

        {/* Social Media Posts Grid */}
        <div className="max-w-6xl mx-auto mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Instagram Reel */}
            <div className="bg-white/85 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden border border-white/20 social-card glass-effect hover:bg-white/90 transition-all duration-500">
              {/* Instagram Header */}
              <div className="flex items-center justify-between p-3">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center">
                    <span className="text-white text-xs font-bold">JS</span>
                  </div>
                  <div>
                    <div className="font-semibold text-xs text-gray-900">dr.skrzypecki.chirurg</div>
                    <div className="text-xs text-gray-500">Chirurg</div>
                  </div>
                </div>
                <button className="bg-blue-500 text-white px-3 py-1 rounded text-xs font-medium hover:bg-blue-600 transition-colors">
                  Obserwuj
                </button>
              </div>

              {/* Instagram Video Content */}
              <div className="relative bg-black aspect-[9/16] max-h-80 overflow-hidden">
                <div className="relative w-full h-full bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center">
                  <div className="absolute inset-0 bg-black/50"></div>
                  <div className="relative text-center text-white">
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Play className="w-8 h-8 text-white ml-1" />
                    </div>
                    <h3 className="text-sm font-semibold mb-2">Video Instagram Reel</h3>
                    <p className="text-xs opacity-80">Kiedy po operacji można wrócić?</p>
                  </div>
                </div>
              </div>

              {/* Instagram Actions */}
              <div className="p-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <Heart className="w-5 h-5 text-gray-700 hover:text-red-500 cursor-pointer" />
                    <MessageCircle className="w-5 h-5 text-gray-700 hover:text-gray-900 cursor-pointer" />
                    <Share className="w-5 h-5 text-gray-700 hover:text-gray-900 cursor-pointer" />
                  </div>
                  <Bookmark className="w-5 h-5 text-gray-700 hover:text-gray-900 cursor-pointer" />
                </div>
                
                <div className="text-xs">
                  <div className="font-semibold text-gray-900 mb-1">147 polubień</div>
                  <div className="text-gray-900">
                    <span className="font-semibold">dr.skrzypecki.chirurg</span>{' '}
                    <span>Kiedy po operacji zaćmy można wrócić do normalnych czynności?</span>
                  </div>
                  <div className="text-gray-500 text-xs mt-1">Zobacz wszystkie komentarze</div>
                  <div className="text-gray-400 text-xs mt-1">2 DNI TEMU</div>
                </div>
              </div>
            </div>

            {/* Facebook Post */}
            <div className="bg-white/85 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden border border-white/20 social-card glass-effect hover:bg-white/90 transition-all duration-500">
              {/* Facebook Header */}
              <div className="p-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center">
                      <span className="text-white text-xs font-bold">JS</span>
                    </div>
                    <div>
                      <div className="font-semibold text-xs text-gray-900">Dr Janusz Skrzypecki</div>
                      <div className="text-xs text-gray-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        3 dni temu
                      </div>
                    </div>
                  </div>
                  <MoreHorizontal className="w-4 h-4 text-gray-500" />
                </div>

                <p className="text-gray-800 text-xs leading-relaxed mb-3">
                  Nowoczesna chirurgia zaćmy to bezpieczne rozwiązanie problemów ze wzrokiem. 
                  Dzięki zaawansowanym technologiom zabieg trwa około 15 minut i jest całkowicie bezbolesny. 
                  📍 Warszawa
                </p>
              </div>

              {/* Facebook Image */}
              <div className="relative bg-gradient-to-br from-green-400 to-blue-500 h-48 flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Eye className="w-6 h-6" />
                  </div>
                  <h3 className="text-sm font-semibold mb-1">Nowoczesne technologie</h3>
                  <p className="text-xs opacity-90">w chirurgii zaćmy</p>
                </div>
              </div>

              {/* Facebook Actions */}
              <div className="p-3">
                <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                  <div className="flex items-center gap-1">
                    <div className="flex -space-x-1">
                      <div className="w-3 h-3 bg-blue-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs">👍</span>
                      </div>
                      <div className="w-3 h-3 bg-red-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs">❤️</span>
                      </div>
                    </div>
                    <span>123</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span>8 komentarzy</span>
                    <span>12 udostępnień</span>
                  </div>
                </div>

                <div className="border-t pt-2 flex items-center justify-around text-gray-600">
                  <button className="flex items-center gap-1 hover:bg-gray-50 px-2 py-1 rounded transition-colors">
                    <Heart className="w-4 h-4" />
                    <span className="text-xs font-medium">Lubię to</span>
                  </button>
                  <button className="flex items-center gap-1 hover:bg-gray-50 px-2 py-1 rounded transition-colors">
                    <MessageCircle className="w-4 h-4" />
                    <span className="text-xs font-medium">Komentuj</span>
                  </button>
                  <button className="flex items-center gap-1 hover:bg-gray-50 px-2 py-1 rounded transition-colors">
                    <Share className="w-4 h-4" />
                    <span className="text-xs font-medium">Udostępnij</span>
                  </button>
                </div>
              </div>
            </div>

            {/* LinkedIn Post */}
            <div className="bg-white/85 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden border border-white/20 social-card glass-effect hover:bg-white/90 transition-all duration-500">
              {/* LinkedIn Header */}
              <div className="p-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-blue-700 flex items-center justify-center">
                      <span className="text-white text-xs font-bold">JS</span>
                    </div>
                    <div>
                      <div className="font-semibold text-xs text-gray-900">Dr hab. Janusz Skrzypecki</div>
                      <div className="text-xs text-gray-500">Chirurg okulistyczny</div>
                      <div className="text-xs text-gray-500">3 dni temu</div>
                    </div>
                  </div>
                  <MoreHorizontal className="w-4 h-4 text-gray-500" />
                </div>

                <p className="text-gray-800 text-xs leading-relaxed mb-3">
                  🔬 AI i Mistrzowie Polski w leczeniu zaćmy
                  <br />
                  Wykorzystanie sztucznej inteligencji w diagnostyce znacznie poprawia precyzję operacji.
                  <br /><br />
                  📱 Nowa technologia IOL 
                  <br />
                  📞 Umów wizytę już dziś
                </p>
              </div>

              {/* LinkedIn Image */}
              <div className="relative bg-gradient-to-br from-orange-400 to-red-500 h-48 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/80 to-red-600/80"></div>
                <div className="relative text-center text-white">
                  <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <div className="text-xl">🤖</div>
                  </div>
                  <h3 className="text-sm font-bold mb-1">AI Mistrzowie</h3>
                  <p className="text-xs opacity-90">Polski zespół ekspertów</p>
                  <div className="mt-3 flex items-center justify-center gap-1 text-xs">
                    <Phone className="w-3 h-3" />
                    <span>Umów wizytę już dziś</span>
                  </div>
                </div>
              </div>

              {/* LinkedIn Actions */}
              <div className="p-3">
                <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                  <div className="flex items-center gap-1">
                    <div className="flex -space-x-1">
                      <div className="w-3 h-3 bg-blue-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs">👍</span>
                      </div>
                      <div className="w-3 h-3 bg-green-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs">💡</span>
                      </div>
                    </div>
                    <span>89 reakcji</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span>5 komentarzy</span>
                    <span>3 udostępnienia</span>
                  </div>
                </div>

                <div className="border-t pt-2 flex items-center justify-around text-gray-600">
                  <button className="flex items-center gap-1 hover:bg-gray-50 px-2 py-1 rounded transition-colors">
                    <Heart className="w-4 h-4" />
                    <span className="text-xs font-medium">Lubię</span>
                  </button>
                  <button className="flex items-center gap-1 hover:bg-gray-50 px-2 py-1 rounded transition-colors">
                    <MessageCircle className="w-4 h-4" />
                    <span className="text-xs font-medium">Komentuj</span>
                  </button>
                  <button className="flex items-center gap-1 hover:bg-gray-50 px-2 py-1 rounded transition-colors">
                    <Share className="w-4 h-4" />
                    <span className="text-xs font-medium">Udostępnij</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Contact Section */}
        <div className="w-full -mx-4 px-4">
          <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 shadow-xl overflow-hidden" style={{
            width: '140%',
            marginLeft: '-20%',
            borderRadius: '1rem'
          }}>
            <div className="p-8 lg:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Brand Section */}
                <div className="text-center lg:text-left">
                  <div className="inline-flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                      <span className="text-blue-900 font-bold text-lg">L</span>
                    </div>
                    <div className="text-left">
                      <div className="text-white font-bold text-lg">NAME</div>
                    </div>
                  </div>
                  <div className="flex gap-3 justify-center lg:justify-start mb-4">
                    <a href="#" className="w-10 h-10 bg-white/15 rounded-full flex items-center justify-center hover:bg-white/25 transition-colors group">
                      <Instagram className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
                    </a>
                    <a href="#" className="w-10 h-10 bg-white/15 rounded-full flex items-center justify-center hover:bg-white/25 transition-colors group">
                      <Facebook className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
                    </a>
                    <a href="#" className="w-10 h-10 bg-white/15 rounded-full flex items-center justify-center hover:bg-white/25 transition-colors group">
                      <Youtube className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
                    </a>
                  </div>
                </div>

                {/* Contact Information */}
                <div>
                  <h3 className="text-white font-bold text-lg mb-4">Kontakt</h3>
                  <div className="space-y-3">
                    <div>
                      <div className="text-white/80 text-sm mb-1">Gabinet okulistyczny:</div>
                      <a href="tel:788913014" className="text-white font-semibold hover:text-blue-200 transition-colors">788 913 014</a>
                    </div>
                    <div>
                      <div className="text-white/80 text-sm mb-1">Rejestracja Mediq (Legionowo):</div>
                      <a href="tel:227742640" className="text-white font-semibold hover:text-blue-200 transition-colors">22 774 26 40</a>
                    </div>
                    <div>
                      <div className="text-white/80 text-sm mb-1">Rejestracja Klinika Sensor (Warszawa):</div>
                      <a href="tel:227103355" className="text-white font-semibold hover:text-blue-200 transition-colors">22 710 33 55</a>
                    </div>
                    <div className="pt-2">
                      <button className="text-white/80 text-sm hover:text-white transition-colors cursor-pointer block mb-1">
                        O soczewkach
                      </button>
                      <button className="text-white/80 text-sm hover:text-white transition-colors cursor-pointer block">
                        Testy
                      </button>
                    </div>
                  </div>
                </div>

                {/* Navigation Menu */}
                <div>
                  <h3 className="text-white font-bold text-lg mb-4">Home</h3>
                  <div className="space-y-2">
                    <button className="block text-white hover:text-blue-200 transition-colors font-medium w-full text-left">
                      Start
                    </button>
                    <button className="block text-white/80 hover:text-white transition-colors w-full text-left">
                      O mnie
                    </button>
                    <button className="block text-white/80 hover:text-white transition-colors w-full text-left">
                      FAQs
                    </button>
                    <button className="block text-white/80 hover:text-white transition-colors w-full text-left">
                      Kontakt
                    </button>
                    <button className="block text-white/80 hover:text-white transition-colors w-full text-left">
                      O soczewkach
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Enhanced CSS Animations */}
      <style jsx>{`
        /* Floating animations with 3D movement */
        @keyframes float-slow {
          0%, 100% { transform: translateY(0) translateX(0) scale(1); }
          33% { transform: translateY(-12px) translateX(8px) scale(1.03); }
          66% { transform: translateY(-4px) translateX(-6px) scale(0.98); }
        }
        
        @keyframes float-slower {
          0%, 100% { transform: translateY(0) translateX(0) rotate(0deg); }
          50% { transform: translateY(16px) translateX(-10px) rotate(2deg); }
        }
        
        @keyframes float-reverse {
          0%, 100% { transform: translateY(0) translateX(0) rotate(0deg); }
          50% { transform: translateY(-20px) translateX(12px) rotate(-3deg); }
        }
        
        @keyframes float-diagonal {
          0%, 100% { transform: translateY(0) translateX(0) scale(1); }
          25% { transform: translateY(-8px) translateX(-8px) scale(1.02); }
          75% { transform: translateY(8px) translateX(8px) scale(0.98); }
        }
        
        /* Icon floating animations */
        @keyframes float-icons {
          0%, 100% { transform: translateY(0) scale(1) rotate(0deg); }
          50% { transform: translateY(-10px) scale(1.1) rotate(3deg); }
        }
        
        @keyframes float-icons-delayed {
          0%, 100% { transform: translateY(0) scale(1) rotate(0deg); }
          50% { transform: translateY(-8px) scale(1.05) rotate(-2deg); }
        }
        
        @keyframes float-icons-slow {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-6px) scale(1.08); }
        }
        
        /* Pulse variations */
        @keyframes pulse-slow {
          0%, 100% { transform: scale(1); opacity: 0.6; }
          50% { transform: scale(1.1); opacity: 0.8; }
        }
        
        @keyframes pulse-slower {
          0%, 100% { transform: scale(1); opacity: 0.4; }
          50% { transform: scale(1.15); opacity: 0.7; }
        }
        
        @keyframes pulse-fast {
          0%, 100% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.2); opacity: 0.9; }
        }
        
        /* Geometric shape animations */
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0) rotate(12deg); }
          50% { transform: translateY(-8px) rotate(15deg); }
        }
        
        @keyframes wiggle {
          0%, 100% { transform: rotate(-3deg) scale(1); }
          25% { transform: rotate(3deg) scale(1.05); }
          75% { transform: rotate(-2deg) scale(0.95); }
        }
        
        /* Twinkling stars */
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          25% { opacity: 0.8; transform: scale(1.3); }
          50% { opacity: 1; transform: scale(1.5); }
          75% { opacity: 0.6; transform: scale(1.2); }
        }
        
        /* Wave animations */
        @keyframes wave {
          0% { transform: translateX(-100%) skewX(-5deg); }
          100% { transform: translateX(100%) skewX(-5deg); }
        }
        
        @keyframes wave-delayed {
          0% { transform: translateX(-100%) skewX(3deg); }
          100% { transform: translateX(100%) skewX(3deg); }
        }
        
        /* Social media bouncing */
        @keyframes social-bounce {
          0%, 100% { transform: translateY(0) rotate(0deg) scale(1); }
          50% { transform: translateY(-12px) rotate(5deg) scale(1.1); }
        }
        
        @keyframes social-bounce-delayed {
          0%, 100% { transform: translateY(0) rotate(0deg) scale(1); }
          50% { transform: translateY(-8px) rotate(-3deg) scale(1.05); }
        }
        
        /* SVG line drawing */
        @keyframes draw-line {
          0% { stroke-dasharray: 0 1000; }
          100% { stroke-dasharray: 1000 0; }
        }
        
        @keyframes draw-line-delayed {
          0% { stroke-dasharray: 0 800; }
          100% { stroke-dasharray: 800 0; }
        }
        
        /* Apply animations */
        .animate-float-slow { animation: float-slow 14s ease-in-out infinite; }
        .animate-float-slower { animation: float-slower 18s ease-in-out infinite; }
        .animate-float-reverse { animation: float-reverse 16s ease-in-out infinite; }
        .animate-float-diagonal { animation: float-diagonal 20s ease-in-out infinite; }
        .animate-float-icons { animation: float-icons 10s ease-in-out infinite; }
        .animate-float-icons-delayed { animation: float-icons-delayed 12s ease-in-out infinite 2s; }
        .animate-float-icons-slow { animation: float-icons-slow 14s ease-in-out infinite 1s; }
        .animate-pulse-slow { animation: pulse-slow 5s ease-in-out infinite; }
        .animate-pulse-slower { animation: pulse-slower 7s ease-in-out infinite; }
        .animate-pulse-fast { animation: pulse-fast 3s ease-in-out infinite; }
        .animate-spin-slow { animation: spin-slow 12s linear infinite; }
        .animate-bounce-slow { animation: bounce-slow 4s ease-in-out infinite; }
        .animate-wiggle { animation: wiggle 6s ease-in-out infinite; }
        .animate-twinkle { animation: twinkle 3s ease-in-out infinite; }
        .animate-wave { animation: wave 10s linear infinite; }
        .animate-wave-delayed { animation: wave-delayed 12s linear infinite 2s; }
        .animate-social-bounce { animation: social-bounce 8s ease-in-out infinite; }
        .animate-social-bounce-delayed { animation: social-bounce-delayed 10s ease-in-out infinite 3s; }
        .animate-draw-line { 
          animation: draw-line 15s ease-in-out infinite;
          stroke-dasharray: 1000;
        }
        .animate-draw-line-delayed { 
          animation: draw-line-delayed 18s ease-in-out infinite 5s;
          stroke-dasharray: 800;
        }
        
        /* Additional hover effects for social cards */
        .social-card {
          transition: all 0.4s ease;
          backdrop-filter: blur(10px);
        }
        
        .social-card:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
          backdrop-filter: blur(15px);
        }
        
        /* Glassmorphism effect */
        .glass-effect {
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </section>
  );
};

export default SocialMediaShowcase;