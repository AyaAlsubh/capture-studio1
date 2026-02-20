import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";

const galleryItems = [
  {
    image: gallery1,
    category: "تصوير أطفال",
    title: "براءة الطفولة",
  },
  {
    image: gallery2,
    category: "تصوير خريجين",
    title: "لحظة التتويج",
  },
  {
    image: gallery3,
    category: "تصوير عائلي",
    title: "دفء العائلة",
  },
  {
    image: gallery4,
    category: "أعياد ميلاد",
    title: "احتفال مميز",
  },
];

const Gallery = () => {
  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-medium mb-4 block">معرض الأعمال</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            من إبداعاتنا
          </h2>
          <p className="text-muted-foreground text-lg">
            لمحة من أعمالنا السابقة التي تعكس شغفنا واحترافيتنا في التصوير
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-2xl ${
                index === 2 ? "md:col-span-2 md:row-span-1" : ""
              }`}
            >
              <div className={`aspect-[4/5] ${index === 2 ? "md:aspect-[2/1]" : ""}`}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 right-0 left-0 p-6">
                  <span className="text-gold text-sm font-medium mb-2 block">
                    {item.category}
                  </span>
                  <h3 className="text-cream text-xl font-bold">
                    {item.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
