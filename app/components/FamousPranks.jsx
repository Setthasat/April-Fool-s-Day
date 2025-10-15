export const FamousPranks = ({ data }) => {
  const yearColors = {
    1996: 'bg-yellow-400',
    1998: 'bg-orange-400',
    2004: 'bg-blue-400',
    2017: 'bg-red-400',
    2019: 'bg-pink-400'
  };

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {data.title}
          </h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto"></div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
          {data.jokes.map((prank, idx) => (
            <div key={idx} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-2">
              <div className="h-48 md:h-56 overflow-hidden">
                <img 
                  src={prank.image} 
                  alt={`${prank.company} - ${prank.title}`}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-gray-800 text-lg">{prank.company}</h4>
                  <span className={`${yearColors[prank.year] || 'bg-gray-400'} text-white px-3 py-1 rounded-full text-sm font-semibold`}>
                    {prank.year}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900">{prank.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                  {prank.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};