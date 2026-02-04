import { useState } from 'react';
import { EmailModal } from './EmailModal';

function App() {
  const [showEmailModal, setShowEmailModal] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <EmailModal isOpen={showEmailModal} onClose={() => setShowEmailModal(false)} />

      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-1">
            <span className="text-3xl font-black text-messenger">Boltable</span>
          </div>
          <button onClick={() => setShowEmailModal(true)} className="bg-messenger text-white px-8 py-3 font-bold text-base hover:bg-messengerDark transition-colors rounded-lg shadow-lg hover:shadow-xl">
            Book Now
          </button>
        </div>
      </header>

      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://www.shutterstock.com/image-photo/blurred-image-food-delivery-courier-600nw-2612434737.jpg"
            alt="City delivery background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-messenger/90 to-messenger/70"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center text-white">
          <p className="text-xl font-bold mb-4 tracking-wide">Built for Wolt & Bolt Couriers</p>
          <p className="text-lg font-semibold mb-6 text-blue-100">Food delivery couriers</p>
          <h1 className="text-6xl sm:text-7xl font-black mb-6 leading-tight">
            ENGWE EP-2 Pro
          </h1>
          <p className="text-2xl sm:text-3xl font-bold mb-2">
            €59.99/Week
          </p>
          <p className="text-xl sm:text-2xl text-blue-100 mb-12 max-w-2xl mx-auto leading-relaxed">
            The only e-bike built for professional couriers. Unlimited earnings potential starts here.
          </p>
          <button onClick={() => setShowEmailModal(true)} className="bg-white text-messenger px-12 py-4 rounded-lg font-black text-lg hover:bg-gray-100 transition-colors shadow-2xl transform hover:scale-105 duration-300">
            Rent Your ENGWE EP-2 Pro
          </button>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-8">
                Meet Your Earnings Partner
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-messenger rounded-lg flex items-center justify-center">
                      <span className="text-xl text-white">⚡</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-gray-900 mb-2">100km Range</h3>
                    <p className="text-gray-700">Full day of deliveries on a single charge. Dominate your zones.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-messenger rounded-lg flex items-center justify-center">
                      <span className="text-xl text-white">🛞</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-gray-900 mb-2">Fat Tires</h3>
                    <p className="text-gray-700">Comfortable and safe ride.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-messenger rounded-lg flex items-center justify-center">
                      <span className="text-xl text-white">📦</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-gray-900 mb-2">40kg Capacity</h3>
                    <p className="text-gray-700">Heavy-duty rack handles your toughest delivery days.</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <img
                src="https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTSF-UTtgazjB1ZW9CFqaSpGvVFV60aDyuzJ1uPESI3uHG9ZIGYt0_CdX4DqbBEwBr0iOalgKNn_G7rBxXKnelw_M4AQSbExxGfPsnosvjKzoblOvEY9gci"
                alt="ENGWE EP-2 Pro e-bike"
                className="w-full h-auto rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-20 sm:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.squarespace-cdn.com/content/v1/646cd7c2d1d6cf6397922147/1734561128785-TJOYMCI7XQNCZRXB8J73/eBike-9.jpg"
            alt="Urban courier delivery"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-messenger/95 to-messenger/85"></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-4xl sm:text-5xl font-black text-center text-white mb-16">
            From Zero to Earnings in 3 Steps
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="bg-white/95 backdrop-blur rounded-xl p-8 shadow-xl hover:shadow-2xl transition-shadow">
              <div className="w-16 h-16 bg-messenger rounded-lg flex items-center justify-center mb-6">
                <span className="text-3xl font-black text-white">1</span>
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-3">Book Instantly</h3>
            </div>
            <div className="bg-white/95 backdrop-blur rounded-xl p-8 shadow-xl hover:shadow-2xl transition-shadow">
              <div className="w-16 h-16 bg-messenger rounded-lg flex items-center justify-center mb-6">
                <span className="text-3xl font-black text-white">2</span>
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-3">Pick Up & Ride</h3>
            </div>
            <div className="bg-white/95 backdrop-blur rounded-xl p-8 shadow-xl hover:shadow-2xl transition-shadow">
              <div className="w-16 h-16 bg-messenger rounded-lg flex items-center justify-center mb-6">
                <span className="text-3xl font-black text-white">3</span>
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-3">Start Earning</h3>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <img
                src="https://i.ibb.co/G3M5MQ2b/Screenshot-3.png"
                alt="Courier in city"
                className="w-full h-auto rounded-lg shadow-2xl object-cover object-left"
              />
            </div>
            <div>
              <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-8">
                Why Wolt & Bolt Couriers Choose Boltable
              </h2>
              <div className="space-y-4 text-lg text-gray-700">
                <p>✓ Premium bike performance means more deliveries per day</p>
                <p>✓ Reliability never costs you a shift or earnings</p>
                <p>✓ Maintenance included—we handle everything</p>
                <p>✓ Support 24/7 for any issues on the road</p>
                <p>✓ No long-term contracts. Cancel anytime.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-gradient-to-r from-messenger to-messengerDark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-6">
            Ready to Maximize Your Earnings?
          </h2>
          <p className="text-xl text-blue-100 mb-10">
            Stop renting from platforms. Own your equipment.
          </p>
          <button onClick={() => setShowEmailModal(true)} className="bg-white text-messenger px-14 py-5 rounded-lg font-black text-lg hover:bg-gray-100 transition-colors shadow-2xl transform hover:scale-105 duration-300 mb-8">
            Get Your ENGWE EP-2 Pro Today
          </button>
          <p className="text-blue-200 text-sm">
            Vilnius & Kaunas
          </p>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <p className="text-lg font-bold text-white mb-2">Boltable</p>
              <p className="text-sm">Premium ENGWE EP-2 Pro rentals for professional couriers</p>
            </div>
            <div>
              <p className="font-bold text-white mb-3">Locations</p>
              <p className="text-sm">Vilnius & Kaunas</p>
            </div>
            <div>
              <p className="font-bold text-white mb-3">For</p>
              <p className="text-sm">Wolt & Bolt couriers</p>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center">
            <p className="text-xs">© 2024 Boltable. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
