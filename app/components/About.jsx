import { Calendar, Lightbulb, Users, Zap } from "lucide-react";

export const About = ({ data }) => {
  const icons = [
    {
      Icon: Calendar,
      label: "April 1st",
      color: "bg-orange-100 text-orange-600",
    },
    {
      Icon: Users,
      label: "Global tradition",
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      Icon: Lightbulb,
      label: "World-renowned fun",
      color: "bg-green-100 text-green-600",
    },
    {
      Icon: Zap,
      label: "Playful surprises",
      color: "bg-purple-100 text-purple-600",
    },
  ];

  return (
    <section id="about" className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {data.title}
          </h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto mb-8"></div>
        </div>

        <div className="max-w-3xl mx-auto mb-12">
          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            {data.description}
          </p>
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-l-4 border-orange-500 p-6 rounded-r-lg">
            <p className="text-gray-800 font-medium text-lg">
              {data.highlight}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto">
          {icons.map(({ Icon, label, color }, idx) => (
            <div key={idx} className="text-center space-y-3">
              <div
                className={`${color} w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center mx-auto shadow-md`}
              >
                <Icon className="w-8 h-8 md:w-10 md:h-10" />
              </div>
              <p className="text-sm md:text-base font-medium text-gray-700">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
