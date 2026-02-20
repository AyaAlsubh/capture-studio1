import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Photography Studio"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-charcoal/90 via-charcoal/70 to-charcoal/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 pt-20">
        <div className="max-w-2xl">
          <span className="inline-block px-4 py-2 rounded-full bg-gold/20 text-gold-light text-sm font-medium mb-6 animate-fade-up">
            ✨ احجز جلستك التصويرية الآن
          </span>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-cream leading-tight mb-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            نُخلّد لحظاتك
            <br />
            <span className="text-gradient-gold">بإبداع احترافي</span>
          </h1>
          
          <p className="text-lg md:text-xl text-cream/80 mb-8 leading-relaxed animate-fade-up" style={{ animationDelay: "0.2s" }}>
            نقدم لكم خدمات تصوير احترافية لجميع المناسبات - من جلسات الأطفال والخريجين 
            إلى تصوير العائلات وأعياد الميلاد. كل لحظة تستحق أن تُخلّد.
          </p>

          <div className="flex flex-wrap gap-4 animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <Button size="lg" asChild>
              <a href="#booking" className="gap-2">
                احجز جلستك
                <ArrowLeft className="w-4 h-4" />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-cream/30 text-cream hover:bg-cream/10">
              <a href="#gallery">شاهد أعمالنا</a>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-cream/20 animate-fade-up" style={{ animationDelay: "0.4s" }}>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-gold">+500</div>
              <div className="text-cream/60 text-sm mt-1">جلسة مكتملة</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-gold"></div>
              <div className="text-cream/60 text-sm mt-1">سنوات خبرة</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-gold">100%</div>
              <div className="text-cream/60 text-sm mt-1">رضا العملاء</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
