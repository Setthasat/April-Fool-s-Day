export const History = ({ data }) => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {data.title}
          </h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto"></div>
        </div>
        
        <div className="max-w-4xl mx-auto space-y-6">
          {data.sections.map((section, idx) => (
            <div key={idx} className="border-l-4 border-yellow-400 bg-gradient-to-r from-yellow-100 to-yellow-50 p-6 md:p-8 rounded-r-xl shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
                {section.heading}
              </h3>
              <p className="text-gray-700 leading-relaxed text-base md:text-lg">
                {section.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
