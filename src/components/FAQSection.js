import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

const FAQSection = () => {
  const [expandedFaq, setExpandedFaq] = useState(0); // First FAQ expanded by default

  const faqData = [
    {
      question: "Na czym polega operacja zaćmy i dlaczego jest najskuteczniejszym leczeniem",
      answer: `• Operacja zaćmy (fakoemulsyfikacja z wszczepieniem soczewki wewnątrzgałkowej, IOL) usuwa przyczynę choroby – zmętniałą naturalną soczewkę.

• Skuteczność przywracania ostrości wzroku przekracza 97-98 %, a powikłania są rzadkie i zazwyczaj odwracalne.

• Zabieg trwa około 10-15 min i wykonywany jest w trybie jednodniowym, w znieczuleniu miejscowym (kroplowym lub okołogałkowym).

• W Europie 98-99% operacji przeprowadza się ambulatoryjnie, co minimalizuje stres i przyspiesza rekonwalescencję.

• Najnowsze europejskie wytyczne ESCRS 2024 oraz zalecenia NICE NG77 (aktualizowane na bieżąco) potwierdzają, że operacja jest złotym standardem leczenia; u pacjentów niskiego ryzyka można rozważyć jednoczesny zabieg obu oczu.`
    },
    {
      question: "Jakie objawy wskazują, że powinienem rozważyć zabieg usunięcia zaćmy",
      answer: "Najczęstsze objawy to pogorszenie ostrości widzenia oraz trudności z widzeniem nocnym (szczególnie podczas prowadzenia samochodu). Pacjenci zgłaszają także olśnienia i zwiększoną wrażliwość na światło, podwójne widzenie jednym okiem oraz żółknięcie lub brązowienie obrazu. Częste zmiany w korekcji okularowej również mogą wskazywać na rozwój zaćmy."
    },
    {
      question: "Czy operacja zaćmy boli i jak wygląda znieczulenie podczas zabiegu",
      answer: "Operacja zaćmy jest wykonywana w znieczuleniu kroplowym (miejscowym), które jest całkowicie bezbolesne. Pacjent pozostaje przytomny przez cały czas zabiegu i może normalnie oddychać. Niektórzy pacjenci odczuwają jedynie delikatny nacisk, ale nie ma to charakteru bólu."
    },
    {
      question: "Jak przygotować się do operacji zaćmy – badania, leki, dieta",
      answer: "Przed zabiegiem konieczne są badania okulistyczne (biometria, OCT, topografia rogówki) oraz podstawowe badania internistyczne (morfologia, elektrokardiogram, ciśnienie tętnicze). Należy kontynuować stałe leki zgodnie z zaleceniami lekarza. W dniu zabiegu można normalnie jeść i pić."
    },
    {
      question: "Ile trwa sama operacja oraz pobyt w klinice w dniu zabiegu",
      answer: "Sam zabieg trwa około 10-15 minut. Cały pobyt w klinice (od przyjęcia do wypisu) wynosi zwykle 2-3 godziny. Obejmuje to przygotowanie do zabiegu, sam zabieg oraz krótką obserwację pooperacyjną."
    },
    {
      question: "Jakie soczewki wewnątrzgałkowe mogą zostać wszczepione (monofokalne, multifokalne, toryczne) i czym się różnią",
      answer: "Soczewki monofokalne zapewniają ostre widzenie na jedną odległość (zwykle dal). Soczewki multifokalne umożliwiają widzenie na różne odległości bez okularów. Soczewki toryczne korygują astygmatyzm. Wybór zależy od stylu życia pacjenta i jego oczekiwań pooperacyjnych."
    },
    {
      question: "Jak przebiega rekonwalescencja po usunięciu zaćmy i kiedy wrócę do normalnych aktywności",
      answer: "Większość pacjentów odzyskuje widzenie już następnego dnia. Pełna rekonwalescencja trwa 4-6 tygodni. Do pracy biurowej można wrócić po 2-3 dniach, do prowadzenia samochodu po tygodniu (po kontroli u lekarza), a do intensywnych ćwiczeń po 4 tygodniach."
    },
    {
      question: "Jakie są możliwe powikłania po operacji zaćmy i jak często występują",
      answer: "Operacja zaćmy jest jedną z najbezpieczniejszych operacji. Poważne powikłania występują u mniej niż 1% pacjentów. Najczęstsze drobne powikłania to przejściowy wzrost ciśnienia śródgałkowego lub niewielki obrzęk rogówki, które zwykle ustępują samoistnie."
    },
    {
      question: "Czy za operację zaćmy można zapłacić z NFZ, prywatnie lub w systemie ratalnym – jakie są koszty",
      answer: "Operacja może być finansowana z NFZ (po skierowaniu i czasie oczekiwania), prywatnie (koszt 3000-8000 zł w zależności od rodzaju soczewki) lub w ramach pakietów medycznych. Prywatnie można wybrać termin i rodzaj soczewki według własnych preferencji."
    },
    {
      question: "Jak poprawić ostrość wzroku po zabiegu- zalecenia dotyczące kropli, okularów i kontroli pooperacyjnych",
      answer: "Po zabiegu stosuje się krople przeciwzapalne i antybiotykowe przez 3-4 tygodnie. Kontrole odbywają się następnego dnia, po tygodniu i po miesiącu. Ostateczna korekcja okularowa ustalana jest po 4-6 tygodniach, gdy oko całkowicie się zagoi."
    }
  ];

  const toggleFaq = (index) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  return (
    <section className="bg-white py-32 relative overflow-hidden">
      <div className="w-full mx-auto px-12 lg:px-16 xl:px-20 2xl:px-24 relative z-10 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-24">
          <div className="inline-flex items-center gap-3 bg-blue-50 text-blue-600 px-6 py-3 rounded-full text-lg font-medium mb-12 border border-blue-200">
            FAQ
          </div>

          <h1 className="text-5xl lg:text-7xl font-bold text-black mb-8 leading-tight">
            Najczęstsze pytania
          </h1>

          <p className="text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Znajdź odpowiedzi na swoje wątpliwości
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-6">
          {faqData.map((faq, index) => (
            <div
              key={index}
              className="border-2 border-gray-200 rounded-3xl bg-white overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
            >
              <button
                onClick={() => toggleFaq(index)}
                className="flex w-full items-center justify-between p-10 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="text-gray-900 font-semibold text-lg lg:text-xl pr-6 leading-relaxed">
                  {faq.question}
                </span>
                <div className="flex-shrink-0">
                  {expandedFaq === index ? (
                    <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center shadow-lg">
                      <Minus className="w-6 h-6 text-white" />
                    </div>
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center shadow-lg hover:bg-blue-700 transition-colors">
                      <Plus className="w-6 h-6 text-white" />
                    </div>
                  )}
                </div>
              </button>

              {expandedFaq === index && (
                <div className="px-10 pb-10">
                  <div className="pt-6 border-t-2 border-gray-100">
                    <div className="text-gray-700 text-lg lg:text-xl leading-relaxed whitespace-pre-line">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;