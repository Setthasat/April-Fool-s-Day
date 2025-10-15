import { Lightbulb } from "lucide-react";

export const FunFacts = ({ data }) => {
  const iconColors = [
    "bg-orange-100 text-orange-600",
    "bg-yellow-100 text-yellow-600",
    "bg-green-100 text-green-600",
    "bg-red-100 text-red-600",
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-yellow-50 to-orange-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {data.title}
          </h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {data.items.map((fact, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-md p-6 flex gap-4 hover:shadow-lg transition-shadow"
            >
              <div
                className={`${iconColors[idx]} w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0`}
              >
                <Lightbulb className="w-6 h-6" />
              </div>
              <p className="text-gray-700 leading-relaxed flex-1">{fact}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
