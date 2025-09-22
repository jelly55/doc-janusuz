import React from "react";
import { Star, MessageSquare } from "lucide-react";

const TestimonialsSection1 = () => {
  const testimonials = [
    {
      text: "Lekarz od razu wzbudza zaufanie, skrupulatnie wszystko wyjaśnia, bardzo komunikatywny i uprzejmy. Po mojej wizycie już zyskuje kolejnego pacjenta, właśnie umówiłam męża na konsultację u p. doktora. Czekam na efekty leczenia.",
      author: "Maria D.",
      initial: "L"
    },
    {
      text: "Profesjonalizm, miła atmosfera, wyczerpujące informacje",
      author: "Katarzyna",
      initial: "L"
    },
    {
      text: "Oby więcej tak zaangażowanych lekarzy, bardzo polecam!",
      author: "Ewa",
      initial: "L"
    },
    {
      text: "Zaangażowany, sprawny i inteligentny lekarz. Bardzo polecam.",
      author: "RK",
      initial: "L"
    }
  ];

  return (
    <section className="bg-white py-32 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="pointer-events-none absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 1200 800" fill="none">
          <g opacity="0.3">
            {[...Array(25)].map((_, i) => (
              <circle
                key={i}
                cx={(i * 137) % 1200}
                cy={((i * 271) % 800)}
                r="3"
                fill="#3B82F6"
              />
            ))}
          </g>
        </svg>
      </div>

      <div className="w-full mx-auto px-12 lg:px-16 xl:px-20 2xl:px-24 relative z-10">
        {/* Header */}
        <div className="text-center mb-24">
          <div className="inline-flex items-center gap-3 bg-blue-50 text-blue-600 px-6 py-3 rounded-full text-lg font-medium mb-12 border border-blue-200">
            <Star className="w-5 h-5 text-blue-500" fill="currentColor" />
            Opinie pacjentów
          </div>

          <h2 className="text-5xl lg:text-7xl font-bold text-black mb-8 leading-tight">
            Co mówią o mnie pacjenci?
          </h2>

          <p className="text-xl lg:text-2xl text-gray-600 max-w-5xl mx-auto leading-relaxed">
            Zaufanie to bardzo ważny czynnik w wyborze chirurga zaćmy! Sprawdź opinie innych.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-8xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-12 shadow-xl border border-gray-100 relative"
            >
              {/* Message icon */}
              <div className="flex items-start gap-6 mb-8">
                <div className="flex-shrink-0">
                  <MessageSquare className="w-10 h-10 text-gray-400" />
                </div>
                <div className="flex-shrink-0">
                  <svg
                    className="w-10 h-10 text-blue-500"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z" />
                  </svg>
                </div>
              </div>

              {/* Testimonial text */}
              <p className="text-gray-800 text-lg lg:text-xl leading-relaxed mb-8">
                {testimonial.text}
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {testimonial.initial}
                </div>
                <span className="text-gray-700 font-medium text-lg">
                  ~ {testimonial.author}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection1;