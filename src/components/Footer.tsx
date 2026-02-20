import { Camera, Instagram, Twitter, Mail, Phone, MapPin, Facebook } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-charcoal text-cream">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-full bg-gradient-gold flex items-center justify-center">
                <Camera className="w-5 h-5 text-charcoal" />
              </div>
              <span className="text-xl font-bold"> المصورة اية </span>
            </div>
            <p className="text-cream/60 leading-relaxed mb-6">
              نُخلّد لحظاتكم الجميلة بعدسة احترافية. خبرة  في تصوير المناسبات والجلسات الخاصة.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-cream/10 hover:bg-gold transition-colors flex items-center justify-center group"
              >
                <Instagram className="w-5 h-5 text-cream group-hover:text-charcoal" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-cream/10 hover:bg-gold transition-colors flex items-center justify-center group"
              >
                <Facebook className="w-5 h-5 text-cream group-hover:text-charcoal" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">روابط سريعة</h3>
            <ul className="space-y-3">
              <li>
                <a href="#home" className="text-cream/60 hover:text-gold transition-colors">
                  الرئيسية
                </a>
              </li>
              <li>
                <a href="#services" className="text-cream/60 hover:text-gold transition-colors">
                  خدماتنا
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-cream/60 hover:text-gold transition-colors">
                  معرض الأعمال
                </a>
              </li>
              <li>
                <a href="#booking" className="text-cream/60 hover:text-gold transition-colors">
                  احجز جلستك
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6">خدماتنا</h3>
            <ul className="space-y-3">
              <li className="text-cream/60">تصوير الأطفال</li>
              <li className="text-cream/60">تصوير الخريجين</li>
              <li className="text-cream/60">تصوير العائلات</li>
              <li className="text-cream/60">أعياد الميلاد</li>
              <li className="text-cream/60">مناسبات خاصة</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6">تواصل معنا</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gold" />
                <span className="text-cream/60" dir="ltr">+962 7 812 54826</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gold" />
                <span className="text-cream/60">ayaalsubh17@gmail.com</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold mt-1" />
                <span className="text-cream/60">الاردن،اربد</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-cream/10 mt-12 pt-8 text-center">
          <p className="text-cream/40 text-sm">
            © 2026 المصورة اية. جميع الحقوق محفوظة
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
