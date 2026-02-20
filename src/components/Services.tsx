import { Baby, GraduationCap, Users, Cake, Heart } from "lucide-react";

const services = [
  {
    icon: Baby,
    title: "تصوير الأطفال",
    description: "جلسات تصوير مميزة للأطفال بأجواء مرحة وآمنة تُبرز براءتهم وجمالهم",
    color: "from-pink-400 to-rose-500",
  },
  {
    icon: GraduationCap,
    title: "تصوير الخريجين",
    description: "توثيق لحظات التخرج بصور احترافية تليق بإنجازكم الأكاديمي",
    color: "from-blue-400 to-indigo-500",
  },
  {
    icon: Users,
    title: "تصوير العائلات",
    description: "جلسات عائلية دافئة تجمع أفراد العائلة في صور تدوم للأبد",
    color: "from-emerald-400 to-teal-500",
  },
  {
    icon: Cake,
    title: "أعياد الميلاد",
    description: "تصوير حفلات أعياد الميلاد بكل تفاصيلها السعيدة والملونة",
    color: "from-amber-400 to-orange-500",
  },
  {
    icon: Heart,
    title: "مناسبات خاصة",
    description: "توثيق كل مناسباتكم الخاصة بلمسة فنية واحترافية متميزة",
    color: "from-purple-400 to-violet-500",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-gradient-warm">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-medium mb-4 block">خدماتنا</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            جلسات تصوير لكل مناسبة
          </h2>
          <p className="text-muted-foreground text-lg">
            نقدم مجموعة متنوعة من خدمات التصوير المصممة خصيصًا لتلبية احتياجاتكم
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-card rounded-2xl p-8 shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-7 h-7 text-white" />
              </div>
              
              <h3 className="text-xl font-bold text-foreground mb-3">
                {service.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
