import React, { useState, useEffect, useRef } from "react";
import {
  Shield,
  Users,
  Award,
  CheckCircle,
  Heart,
  Star,
  Sparkles,
} from "lucide-react";

const Clinicpartnership = () => {
  const [visibleItems, setVisibleItems] = useState(new Set());
  const [isHeaderVisible, setIsHeaderVisible] = useState(false);
  const sectionRef = useRef(null);
  const itemRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === sectionRef.current && entry.isIntersecting) {
            setIsHeaderVisible(true);
          } else if (entry.isIntersecting) {
            const index = itemRefs.current.indexOf(entry.target);
            if (index !== -1) {
              setVisibleItems((prev) => new Set([...prev, index]));
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    itemRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
      itemRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, []);

  const pricingFeatures = [
    "od 5000zł - soczewka jednoogniskowa premium",
    "od 6000zł soczewka jednoogniskowa plus premium", 
    "od 9000zł soczewka EDOF premium",
    "od 10000zł soczewka full vision premium",
  ];

  return (
    <section
      ref={sectionRef}
      className="bg-white relative overflow-hidden min-h-screen"
    >
      {/* Background pattern - very subtle */}
      <div className="pointer-events-none absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 1200 800" fill="none">
          <g opacity="0.3">
            {[...Array(20)].map((_, i) => (
              <circle
                key={i}
                cx={(i * 137) % 1200}
                cy={((i * 271) % 800)}
                r="2"
                fill="#3B82F6"
              />
            ))}
          </g>
        </svg>
      </div>

      <div className="w-full mx-auto px-8 lg:px-12 xl:px-16 relative z-10 py-20">


        {/* Patient Satisfaction Section */}
        <section className="mb-32">
          {/* Header with badge */}
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-3 bg-blue-50 text-blue-600 px-6 py-3 rounded-full text-lg font-medium mb-10 border border-blue-200">
              <Star className="w-5 h-5 text-blue-500" fill="currentColor" />
              Przed i po
            </div>

            <h2 className="text-5xl lg:text-7xl font-bold text-black mb-8 leading-tight">
              Zadowolenie pacjentów jest najważniejsze!
            </h2>

            <p className="text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Dobrze przeprowadzona kwalifikacja oraz zabieg chirurgiczny to ogromna
              satysfakcja dla chirurga.
            </p>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center max-w-7xl mx-auto">
            {/* Happy couple image */}
            <div className="lg:col-span-5">
              <div className="relative">
                <div className="overflow-hidden rounded-3xl shadow-2xl">
                  <img
                    src="/use4.png"
                    alt="Happy couple after surgery"
                    className="w-full h-96 lg:h-[500px] object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Statistics */}
            <div className="lg:col-span-7 space-y-12">
              {/* First Statistic */}
              <div className="flex items-center gap-12">
                <div className="relative w-36 h-36 flex-shrink-0">
                  {/* Background circle */}
                  <svg className="w-36 h-36 transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="#E5E7EB"
                      strokeWidth="2"
                    />
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="#3B82F6"
                      strokeWidth="3"
                      strokeDasharray="98, 100"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-4xl font-bold text-blue-600">98%</span>
                  </div>
                </div>

                <div className="flex-1">
                  <h3 className="text-3xl lg:text-4xl font-bold text-black leading-tight">
                    98% pacjentów uzyskuje poprawę widzenia po operacji
                  </h3>
                </div>
              </div>

              {/* Second Statistic */}
              <div className="flex items-center gap-12">
                <div className="relative w-36 h-36 flex-shrink-0">
                  {/* Background circle */}
                  <svg className="w-36 h-36 transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="#E5E7EB"
                      strokeWidth="2"
                    />
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="#3B82F6"
                      strokeWidth="3"
                      strokeDasharray="98, 100"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-4xl font-bold text-blue-600">98%</span>
                  </div>
                </div>

                <div className="flex-1">
                  <h3 className="text-3xl lg:text-4xl font-bold text-black leading-tight">
                    98% pacjentów jest zadowolona z efektu zabiegu
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section>
          {/* Header with badge */}
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-3 bg-blue-50 text-blue-600 px-6 py-3 rounded-full text-lg font-medium mb-10 border border-blue-200">
              <Shield className="w-5 h-5 text-blue-500" />
              Cennik
            </div>

            <h2 className="text-5xl lg:text-7xl font-bold text-black mb-8 leading-tight">
              Ile kosztuje transformacja widzenia?
            </h2>

            <p className="text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Koszt operacji wynika z ceny soczewki, która powinna być uszyta na miarę!
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
            {/* NFZ Option */}
            <div className="bg-white rounded-3xl p-12 shadow-2xl border-2 border-gray-200 relative overflow-hidden">
              <div className="text-center mb-12">
                <h3 className="text-3xl font-bold text-black mb-8">Cennik</h3>
                <div className="text-6xl lg:text-7xl font-bold text-black mb-10">0zł/NFZ</div>
                <button className="w-full bg-blue-600 text-white py-5 px-8 rounded-2xl font-semibold text-xl hover:bg-blue-700 transition-colors">
                  Wybierz NFZ
                </button>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4 p-6 bg-gray-50 rounded-2xl">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700 font-medium text-lg">
                    soczewka jednoogniskowa standard
                  </span>
                </div>
              </div>
            </div>

            {/* Premium Option */}
            <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 rounded-3xl p-12 shadow-2xl text-white relative overflow-hidden">
              {/* Recommended Badge */}
              <div className="absolute top-8 right-8 bg-white/20 backdrop-blur-sm px-5 py-3 rounded-full text-sm font-bold border border-white/30">
                REKOMENDOWANE
              </div>

              <div className="text-center mb-12 pt-6">
                <h3 className="text-3xl font-bold mb-8">Cennik</h3>
                <div className="text-6xl lg:text-7xl font-bold mb-10">od 5000zł/Premium</div>
                <button className="w-full bg-white text-blue-600 py-5 px-8 rounded-2xl font-semibold text-xl hover:bg-gray-100 transition-colors">
                  Wybierz Premium
                </button>
              </div>

              <div className="space-y-6">
                {pricingFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20"
                  >
                    <CheckCircle className="w-6 h-6 text-white flex-shrink-0" />
                    <span className="text-white font-medium text-lg">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
};

export default Clinicpartnership;