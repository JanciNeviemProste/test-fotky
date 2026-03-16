const galleryItems = [
  { id: 1, random: 10, title: 'Kapibara pri rieke' },
  { id: 2, random: 11, title: 'Rodina kapibár' },
  { id: 3, random: 12, title: 'Kapibara v tráve' },
  { id: 4, random: 13, title: 'Odpočívajúca kapibara' },
  { id: 5, random: 14, title: 'Kapibara vo vode' },
  { id: 6, random: 15, title: 'Mladé kapibary' },
  { id: 7, random: 16, title: 'Kapibara na súši' },
  { id: 8, random: 17, title: 'Kapibara s priateľmi' },
  { id: 9, random: 18, title: 'Kapibara za úsvitu' },
  { id: 10, random: 19, title: 'Kapibara v lese' },
  { id: 11, random: 20, title: 'Kapibara v savane' },
  { id: 12, random: 21, title: 'Kapibara pri jazere' },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-16 lg:py-24 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block bg-blue-500/10 border border-blue-500/30 text-blue-400 text-sm font-semibold px-4 py-2 rounded-full mb-4">
            Fotografie
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Galéria kapibár
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Zbierka krásnych fotografií týchto úžasných zvieratiek z celého sveta.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className="relative aspect-square overflow-hidden rounded-lg group cursor-pointer bg-gray-800 hover:scale-[1.02] transition-all duration-300 shadow-md hover:shadow-lg"
            >
              <img
                src={`https://picsum.photos/600/600?random=${item.random}`}
                alt={item.title}
                className="w-full h-full object-cover transition-all duration-300 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-semibold text-sm text-center px-3">
                  {item.title}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
