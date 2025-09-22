import React, { useEffect } from "react";
import { Star, Calendar, MapPin, Clock } from "lucide-react";

const AppointmentBookingPage = () => {
  useEffect(() => {
    // Load the ZnanyLekarz widget script
    const script = document.createElement('script');
    script.innerHTML = `
      !function($_x,_s,id){
        var js,fjs=$_x.getElementsByTagName(_s)[0];
        if(!$_x.getElementById(id)){
          js = $_x.createElement(_s);
          js.id = id;
          js.src = "//platform.docplanner.com/js/widget.js";
          fjs.parentNode.insertBefore(js,fjs);
        }
      }(document,"script","zl-widget-s");
    `;
    document.body.appendChild(script);

    return () => {
      // Cleanup: remove script when component unmounts
      const existingScript = document.getElementById('zl-widget-s');
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, []);

  return (
    <section className="bg-white py-32 relative overflow-hidden min-h-screen">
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
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-3 bg-blue-50 text-blue-600 px-6 py-3 rounded-full text-lg font-medium mb-12 border border-blue-200">
            <Star className="w-5 h-5 text-blue-500" fill="currentColor" />
            Umów wizytę
          </div>

          <h1 className="text-5xl lg:text-7xl font-bold text-black mb-8 leading-tight">
            Wybierz dogodny termin i umów wizytę!
          </h1>

          <p className="text-xl lg:text-2xl text-gray-600 max-w-5xl mx-auto leading-relaxed">
            W czasie konsultacji wspólnie wybierzemy najlepsze rozwiązanie dla Twoich oczu
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 max-w-8xl mx-auto">
          {/* Doctor Info Card */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 sticky top-8">
              {/* Doctor Profile */}
              <div className="flex items-start gap-6 mb-8">
                <div className="w-24 h-24 bg-gray-200 rounded-2xl overflow-hidden flex-shrink-0">
                  <img 
                    src="/doctor-profile.jpg" 
                    alt="Dr. Janusz Skrzypecki"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div className="w-full h-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-2xl" style={{display: 'none'}}>
                    JS
                  </div>
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-2xl font-bold text-black">
                      dr hab. n. med. Janusz Skrzypecki
                    </h3>
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-2">
                    Ophthalmologist, Pediatric ophthalmologist
                  </p>
                  
                  <div className="flex items-center gap-2 mb-4">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-600">Warsaw</span>
                    <span className="text-blue-600 underline cursor-pointer">6 addresses</span>
                  </div>
                  
                  <p className="text-sm text-gray-500 mb-4">Pwz No: 2986 131</p>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="w-4 h-4 text-yellow-400" fill="currentColor" />
                      ))}
                    </div>
                    <span className="text-blue-600 underline cursor-pointer text-sm">361 opinions</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4">
                <button className="w-full bg-blue-600 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-3">
                  <Calendar className="w-5 h-5" />
                  Make an appointment
                </button>
                
                <button className="w-full bg-gray-100 text-gray-700 py-4 px-6 rounded-xl font-semibold text-lg hover:bg-gray-200 transition-colors">
                  ➤ Send Message
                </button>
              </div>

              {/* Quick Info */}
              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-xl">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                    <MapPin className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Convenient Location</p>
                    <p className="text-sm text-gray-600">Multiple addresses in Warsaw</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-4 bg-green-50 rounded-xl">
                  <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                    <Clock className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Fast Appointments</p>
                    <p className="text-sm text-gray-600">Usually same-day availability</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Widget Container */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 min-h-[600px]">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-black mb-4">Make an appointment</h2>
                <p className="text-gray-600">Select your preferred date and time for the consultation</p>
              </div>
              
              {/* ZnanyLekarz Widget Container */}
              <div id="zl-widget-container" className="w-full">
                <a 
                  id="zl-url" 
                  className="zl-url block w-full text-center py-8 text-blue-600 hover:text-blue-800 transition-colors" 
                  href="https://www.znanylekarz.pl/janusz-skrzypecki/okulista-okulista-dzieciecy/legionowo" 
                  rel="nofollow" 
                  data-zlw-doctor="janusz-skrzypecki" 
                  data-zlw-type="big_with_calendar" 
                  data-zlw-opinion="false" 
                  data-zlw-hide-branding="true" 
                  data-zlw-saas-only="true" 
                  data-zlw-a11y-title="Widget umówienia wizyty lekarskiej"
                >
                  <div className="text-center">
                    <Calendar className="w-12 h-12 mx-auto mb-4 text-blue-600" />
                    <p className="text-xl font-semibold mb-2">Book Your Appointment</p>
                    <p className="text-gray-600">Click here to access the booking calendar</p>
                  </div>
                </a>
              </div>

              {/* Placeholder content that will be replaced by the widget */}
              <div className="mt-8 p-6 bg-blue-50 rounded-xl border border-blue-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-blue-800">Booking Information</h3>
                </div>
                <ul className="space-y-2 text-blue-700">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    Available appointments update in real-time
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    Choose from multiple clinic locations
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    Instant confirmation via email and SMS
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AppointmentBookingPage;