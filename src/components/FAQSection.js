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
    <section className="faq-section">
      <div className="faq-container">
        {/* Header */}
        <div className="faq-header">
          <div className="faq-badge">
            FAQ
          </div>

          <h1 className="faq-title">
            <span style={{ color: '#2563eb' }}>Najczęstsze</span> pytania
          </h1>

          <p className="faq-description">
            Znajdź odpowiedzi na swoje wątpliwości
          </p>
        </div>

        {/* FAQ Items */}
        <div className="faq-list">
          {faqData.map((faq, index) => (
            <div
              key={index}
              className="faq-item"
            >
              <button
                onClick={() => toggleFaq(index)}
                className="faq-button"
              >
                <span className="faq-question">
                  {faq.question}
                </span>
                <div className="faq-icon-container">
                  {expandedFaq === index ? (
                    <div className="faq-icon expanded">
                      <Minus className="icon" />
                    </div>
                  ) : (
                    <div className="faq-icon collapsed">
                      <Plus className="icon" />
                    </div>
                  )}
                </div>
              </button>

              {expandedFaq === index && (
                <div className="faq-answer-container">
                  <div className="faq-answer-content">
                    <div className="faq-answer">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .faq-section {
          background-color: white;
          padding: 48px 24px;
          position: relative;
          overflow: hidden;
        }

        .faq-container {
          width: 100%;
          margin: 0 auto;
          max-width: 1800px;
          position: relative;
          z-index: 10;
        }

        .faq-header {
          text-align: center;
          margin-bottom: 80px;
        }

        .faq-badge {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          background-color: #eff6ff;
          color: #2563eb;
          padding: 8px 16px;
          border-radius: 9999px;
          font-size: 14px;
          font-weight: 500;
          margin-bottom: 32px;
          border: 1px solid #dbeafe;
          width: fit-content;
        }

        .faq-title {
          font-size: 56px;
          font-weight: bold;
          color: #111827;
          margin-bottom: 32px;
          line-height: 1.1;
        }

        .faq-description {
          font-size: 20px;
          color: #4b5563;
          max-width: 800px;
          margin: 0 auto;
          line-height: 1.6;
        }

        .faq-list {
          display: flex;
          flex-direction: column;
          gap: 24px;
          max-width: 1400px;
          margin: 0 auto;
        }

        .faq-item {
          border: 2px solid #dbeafe;
          border-radius: 16px;
          background-color: white;
          overflow: hidden;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
          transition: all 0.2s;
        }

        .faq-item:hover {
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
          border-color: #2563eb;
        }

        .faq-button {
          display: flex;
          width: 100%;
          align-items: center;
          justify-content: space-between;
          padding: 40px;
          text-align: left;
          background: none;
          border: none;
          cursor: pointer;
          transition: background-color 0.2s;
        }

        .faq-button:hover {
          background-color: #f9fafb;
        }

        .faq-question {
          color: #111827;
          font-weight: 600;
          font-size: 20px;
          padding-right: 24px;
          line-height: 1.4;
        }

        .faq-icon-container {
          flex-shrink: 0;
        }

        .faq-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
          transition: all 0.2s;
        }

        .expanded {
          background-color: #2563eb;
        }

        .collapsed {
          background-color: #2563eb;
        }

        .collapsed:hover {
          background-color: #1d4ed8;
        }

        .icon {
          width: 24px;
          height: 24px;
          color: white;
        }

        .faq-answer-container {
          padding: 0 40px 40px;
        }

        .faq-answer-content {
          padding-top: 24px;
          border-top: 2px solid #e5e7eb;
        }

        .faq-answer {
          color: #374151;
          font-size: 18px;
          line-height: 1.6;
          white-space: pre-line;
        }

        /* Large desktop screens */
        @media (max-width: 1400px) {
          .faq-container {
            max-width: 1200px;
            padding: 0 40px;
          }

          .faq-title {
            font-size: 48px;
          }

          .faq-list {
            max-width: 1000px;
          }
        }

        /* Large tablets */
        @media (max-width: 1200px) {
          .faq-title {
            font-size: 44px;
          }

          .faq-description {
            font-size: 18px;
          }

          .faq-question {
            font-size: 18px;
          }

          .faq-answer {
            font-size: 17px;
          }
        }

        /* Tablets */
        @media (max-width: 1024px) {
          .faq-section {
            padding: 32px 20px;
          }

          .faq-header {
            margin-bottom: 48px;
          }

          .faq-title {
            font-size: 38px;
            line-height: 1.2;
          }

          .faq-description {
            font-size: 17px;
          }

          .faq-button {
            padding: 32px;
          }

          .faq-answer-container {
            padding: 0 32px 32px;
          }

          .faq-question {
            font-size: 18px;
          }

          .faq-answer {
            font-size: 16px;
          }
        }

        /* Small tablets */
        @media (max-width: 768px) {
          .faq-section {
            padding: 24px 16px;
          }

          .faq-header {
            margin-bottom: 40px;
          }

          .faq-title {
            font-size: 32px;
          }

          .faq-description {
            font-size: 16px;
          }

          .faq-button {
            padding: 28px;
          }

          .faq-answer-container {
            padding: 0 28px 28px;
          }

          .faq-question {
            font-size: 16px;
            padding-right: 16px;
          }

          .faq-answer {
            font-size: 15px;
          }

          .faq-icon {
            width: 36px;
            height: 36px;
          }

          .icon {
            width: 20px;
            height: 20px;
          }
        }

        /* Large phones */
        @media (max-width: 640px) {
          .faq-title {
            font-size: 28px;
            line-height: 1.3;
          }

          .faq-description {
            font-size: 15px;
          }

          .faq-question {
            font-size: 15px;
          }

          .faq-answer {
            font-size: 14px;
          }
        }

        /* Small phones */
        @media (max-width: 480px) {
          .faq-section {
            padding: 20px 12px;
          }

          .faq-header {
            margin-bottom: 32px;
          }

          .faq-title {
            font-size: 24px;
          }

          .faq-description {
            font-size: 14px;
          }

          .faq-badge {
            font-size: 13px;
            padding: 6px 12px;
            gap: 8px;
          }

          .faq-list {
            gap: 20px;
          }

          .faq-button {
            padding: 24px;
            flex-direction: column;
            align-items: flex-start;
            gap: 16px;
          }

          .faq-answer-container {
            padding: 0 24px 24px;
          }

          .faq-answer-content {
            padding-top: 16px;
          }

          .faq-question {
            font-size: 14px;
            padding-right: 0;
            line-height: 1.5;
          }

          .faq-answer {
            font-size: 13px;
          }

          .faq-icon-container {
            align-self: flex-end;
          }

          .faq-icon {
            width: 32px;
            height: 32px;
          }

          .icon {
            width: 18px;
            height: 18px;
          }
        }

        /* Extra small phones */
        @media (max-width: 360px) {
          .faq-section {
            padding: 16px 8px;
          }

          .faq-title {
            font-size: 20px;
          }

          .faq-description {
            font-size: 13px;
          }

          .faq-button {
            padding: 20px;
          }

          .faq-answer-container {
            padding: 0 20px 20px;
          }

          .faq-question {
            font-size: 13px;
          }

          .faq-answer {
            font-size: 12px;
          }
        }
      `}</style>
    </section>
  );
};

export default FAQSection;