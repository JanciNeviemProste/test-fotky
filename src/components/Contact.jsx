import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Ďakujeme za správu! Čoskoro sa ozveme.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const inputClass =
    'w-full bg-gray-800 border border-gray-700 text-gray-100 placeholder-gray-500 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300';

  return (
    <section id="contact" className="py-16 lg:py-24 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block bg-blue-500/10 border border-blue-500/30 text-blue-400 text-sm font-semibold px-4 py-2 rounded-full mb-4">
            Kontakt
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Napíšte nám
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Máte otázky o kapibárach alebo chcete zdieľať svoje fotografie? Kontaktujte nás!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Form */}
          <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-8 shadow-md">
            <h3 className="text-xl font-semibold text-white mb-6">Odoslať správu</h3>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-300 mb-2">
                  Meno
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Vaše meno"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-300 mb-2">
                  E-mail
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="vas@email.sk"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-gray-300 mb-2">
                  Predmet
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="O čom píšete?"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-300 mb-2">
                  Správa
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Napíšte svoju správu..."
                  className={inputClass + ' resize-none'}
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-500 hover:bg-blue-400 text-white font-semibold px-6 py-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800 hover:scale-[1.02] mt-2"
              >
                Odoslať správu
              </button>
            </form>
          </div>

          {/* Contact info */}
          <div className="flex flex-col gap-6">
            <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-8 shadow-md">
              <h3 className="text-xl font-semibold text-white mb-6">Kontaktné informácie</h3>
              <div className="flex flex-col gap-5">
                <div className="flex items-start gap-3">
                  <span className="text-2xl" aria-hidden="true">📧</span>
                  <div>
                    <p className="text-sm font-semibold text-gray-400 mb-1">E-mail</p>
                    <a
                      href="mailto:info@kapibarasvet.sk"
                      className="text-blue-400 hover:text-blue-300 transition-all duration-300 focus:outline-none focus:underline"
                    >
                      info@kapibarasvet.sk
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-2xl" aria-hidden="true">📱</span>
                  <div>
                    <p className="text-sm font-semibold text-gray-400 mb-1">Telefón</p>
                    <a
                      href="tel:+421900123456"
                      className="text-gray-100 hover:text-white transition-all duration-300 focus:outline-none focus:underline"
                    >
                      +421 900 123 456
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-2xl" aria-hidden="true">📍</span>
                  <div>
                    <p className="text-sm font-semibold text-gray-400 mb-1">Adresa</p>
                    <p className="text-gray-100">Prírodná 12, Bratislava, Slovensko</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-2xl" aria-hidden="true">🕐</span>
                  <div>
                    <p className="text-sm font-semibold text-gray-400 mb-1">Otváracie hodiny</p>
                    <p className="text-gray-100">Po – Pi: 9:00 – 17:00</p>
                    <p className="text-gray-400 text-sm">Víkend: zatvorené</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-6">
              <p className="text-blue-300 text-sm leading-relaxed">
                💡 <strong className="text-blue-200">Tip:</strong> Ak máte vlastné fotografie kapibár a chcete ich zdieľať s naším komunitou, radi ich zaradíme do galérie!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
