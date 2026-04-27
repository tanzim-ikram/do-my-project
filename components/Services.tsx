import { Monitor, Cpu, Code2, BrainCircuit, MousePointerClick } from "lucide-react";

const services = [
  {
    title: "Web Solutions",
    description: "Full-stack web applications, scalable APIs, and responsive dashboards.",
    icon: Monitor,
    colorClass: "group-hover:border-[#3B82F6] group-hover:shadow-[0_0_20px_rgba(59,130,246,0.2)]",
    iconColor: "text-[#3B82F6]",
  },
  {
    title: "Robotics & IoT Projects",
    description: "Arduino, ESP32, Raspberry Pi, and custom sensor integrations.",
    icon: Cpu,
    colorClass: "group-hover:border-[#F97316] group-hover:shadow-[0_0_20px_rgba(249,115,22,0.2)]",
    iconColor: "text-[#F97316]",
  },
  {
    title: "Software & Python Solutions",
    description: "Automation scripts, desktop applications, and data processing.",
    icon: Code2,
    colorClass: "group-hover:border-[#22C55E] group-hover:shadow-[0_0_20px_rgba(34,197,94,0.2)]",
    iconColor: "text-[#22C55E]",
  },
  {
    title: "AI, ML & Deep Learning",
    description: "Computer vision, NLP, predictive models, and custom AI agents.",
    icon: BrainCircuit,
    colorClass: "group-hover:border-[#A855F7] group-hover:shadow-[0_0_20px_rgba(168,85,247,0.2)]",
    iconColor: "text-[#A855F7]",
  },
  {
    title: "HCI & UI/UX",
    description: "User research, Figma prototypes, and interactive TUI designs.",
    icon: MousePointerClick,
    colorClass: "group-hover:border-[#EC4899] group-hover:shadow-[0_0_20px_rgba(236,72,153,0.2)]",
    iconColor: "text-[#EC4899]",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-[#111111] border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Our Expertise</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Comprehensive solutions across multiple engineering domains tailored to your academic needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className={`group p-6 rounded-2xl bg-white/5 border border-white/10 transition-all duration-300 ${service.colorClass}`}
              >
                <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4 transition-transform group-hover:scale-110`}>
                  <Icon className={`w-6 h-6 ${service.iconColor}`} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                <p className="text-gray-400">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
