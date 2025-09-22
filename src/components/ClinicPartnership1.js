import React from 'react';

const ClinicPartnership = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-blue-100 py-20">
      {/* Network background - positioned on the right */}
      <div className="pointer-events-none absolute inset-0">
        <svg
          viewBox="0 0 1200 700"
          className="absolute right-[-180px] top-[-40px] h-[760px] w-[760px] opacity-40"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="bgfade" r="75%">
              <stop offset="0%" stopColor="#E8F1FF" />
              <stop offset="100%" stopColor="white" />
            </radialGradient>
          </defs>
          <circle cx="350" cy="350" r="350" fill="url(#bgfade)" />
          <g stroke="#BBD7FF" strokeWidth="1.5" opacity="0.8">
            <circle cx="350" cy="350" r="300" fill="none" />
            <circle cx="350" cy="350" r="220" fill="none" />
            <circle cx="350" cy="350" r="140" fill="none" />
            <path d="M50 350 L650 350" />
            <path d="M350 50 L350 650" />
            <path d="M120 170 L580 530" />
            <path d="M120 530 L580 170" />
          </g>
          <g fill="#C9E0FF">
            <circle cx="350" cy="50" r="6" />
            <circle cx="350" cy="650" r="6" />
            <circle cx="50" cy="350" r="6" />
            <circle cx="650" cy="350" r="6" />
            <circle cx="120" cy="170" r="4" />
            <circle cx="580" cy="530" r="4" />
            <circle cx="120" cy="530" r="4" />
            <circle cx="580" cy="170" r="4" />
          </g>
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-8 relative z-10">
        {/* Hospital logos */}
        <div className="flex items-center gap-8 mb-12">
          <img
            src="/use2.png"
            alt="SZPITAL Mediq"
            className="h-20 w-auto rounded-lg bg-white shadow-lg border border-gray-200 p-3"
          />
          <img
            src="/use3.png"
            alt="SZPITAL IBIS SENSOR CLINIC"
            className="h-20 w-auto rounded-lg bg-white shadow-lg border border-gray-200 p-3"
          />
        </div>

        {/* Main heading */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-8 max-w-2xl">
          Kliniki z którymi współpracuję
        </h1>

        {/* Description paragraph */}
        <p className="text-lg md:text-xl lg:text-2xl text-gray-700 leading-relaxed mb-12 max-w-5xl">
          Operuję w dwóch renomowanych ośrodkach: Klinice Mediq w Legionowie oraz Klinice Sensor w Warszawie. 
          Obie placówki mają wieloletnie doświadczenie we współpracy z chirurgami zaćmy, doświadczone zespoły 
          anestezjologiczne oraz nowoczesny sprzęt mikrochirurgiczny, co zapewnia bezpieczeństwo i przewidywalny 
          efekt pooperacyjny.
        </p>

        {/* Feature list with rounded pills */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl">
          {[
            "wieloletnie doświadczenie w operacjach zaćmy",
            "najnowocześniejsze urządzenia i technologie",
            "doświadczony zespół anestezjologów, instrumentariuszek oraz pielęgniarek",
            "możliwość operacji na NFZ lub prywatnie"
          ].map((feature, index) => (
            <div
              key={index}
              className="flex items-center gap-4 bg-white rounded-full border border-gray-300 px-6 py-4 shadow-sm hover:shadow-lg transition-shadow duration-200"
            >
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth="2.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              </div>
              <span className="text-gray-800 text-base md:text-lg lg:text-xl font-medium">
                {feature}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClinicPartnership;