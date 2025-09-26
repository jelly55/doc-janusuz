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
      className="bg-white relative overflow-hidden min-h-screen py-12 px-6"
    >
      {/* Background pattern - very subtle */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 1200 800" fill="none">
          <g opacity="0.3">
            {[...Array(20)].map((_, i) => (
              <circle
                key={i}
                cx={(i * 137) % 1200}
                cy={((i * 271) % 800)}
                r="2"
                fill="#2563eb"
              />
            ))}
          </g>
        </svg>
      </div>

      <div className="w-full max-w-screen-2xl mx-auto relative z-10">
        {/* Patient Satisfaction Section */}
        <section className="mb-40">
          {/* Header with badge */}
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-3 bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-sm font-medium mb-8 border border-blue-200">
              <Star className="w-4 h-4" fill="currentColor" />
              Przed i po
            </div>

            <h2 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-8 leading-tight">
              Zadowolenie pacjentów jest <span className="text-blue-600">najważniejsze!</span>
            </h2>

            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Dobrze przeprowadzona kwalifikacja oraz zabieg chirurgiczny to ogromna
              satysfakcja dla chirurga.
            </p>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center max-w-6xl mx-auto">
            {/* Happy couple image */}
            <div className="lg:col-span-5 order-1">
              <div className="overflow-hidden rounded-2xl shadow-xl">
                <img
                  src="/use4.png"
                  alt="Happy couple after surgery"
                  className="w-full h-[500px] object-cover"
                  onError={(e) => {
                    e.target.src = "https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=600";
                  }}
                />
              </div>
            </div>

            {/* Statistics */}
            <div className="lg:col-span-7 order-2 flex flex-col gap-12">
              {/* First Statistic */}
              <div className="flex items-center gap-12">
                <div className="relative w-36 h-36 flex-shrink-0">
                  {/* Background circle */}
                  <svg className="w-36 h-36 transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="#e5e7eb"
                      strokeWidth="2"
                    />
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="#2563eb"
                      strokeWidth="3"
                      strokeDasharray="98, 100"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl font-bold text-blue-600">98%</span>
                  </div>
                </div>

                <div className="flex-1">
                  <h3 className="text-3xl font-bold text-gray-900 leading-tight">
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
                      stroke="#e5e7eb"
                      strokeWidth="2"
                    />
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="#2563eb"
                      strokeWidth="3"
                      strokeDasharray="98, 100"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl font-bold text-blue-600">98%</span>
                  </div>
                </div>

                <div className="flex-1">
                  <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 leading-tight">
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

            <h2 className="text-4xl lg:text-5xl font-bold text-black mb-8 leading-tight">
              Ile kosztuje <span className="text-blue-600">transformacja widzenia?</span>
            </h2>

            <p className="text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Koszt operacji wynika z ceny soczewki, która powinna być uszyta na miarę!
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
            {/* NFZ Option */}
            <div className="bg-white rounded-3xl p-12 shadow-2xl border-2 border-gray-200 relative overflow-hidden">
              <div className="text-center mb-12">
                <h3 className="text-xl lg:text-2xl font-bold text-black mb-8">Cennik</h3>
                <div className="text-3xl lg:text-4xl font-bold text-black mb-10">0zł/NFZ</div>
                <button className="w-full bg-blue-600 text-white py-4 px-8 rounded-2xl font-semibold text-lg hover:bg-blue-700 transition-colors">
                  Wybierz NFZ
                </button>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4 p-6 bg-gray-50 rounded-2xl">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700 font-medium text-base lg:text-lg">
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
                <h3 className="text-xl lg:text-2xl font-bold mb-8">Cennik</h3>
                <div className="text-3xl lg:text-4xl font-bold mb-10">od 5000zł/Premium</div>
                <button className="w-full bg-white text-blue-600 py-4 px-8 rounded-2xl font-semibold text-lg hover:bg-gray-100 transition-colors">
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
                    <span className="text-white font-medium text-base lg:text-lg">{feature}</span>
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