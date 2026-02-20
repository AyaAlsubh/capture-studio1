import { useState } from "react";
import { Calendar, User, Phone, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAvailableTimeSlots } from "@/hooks/useAvailableTimeSlots";
import SessionTypeSelector from "@/components/booking/SessionTypeSelector";
import DurationSelector from "@/components/booking/DurationSelector";
import TimeSlotSelector from "@/components/booking/TimeSlotSelector";
import emailjs from "emailjs-com";

const sessionTypes = [
  { id: "children", label: "تصوير أطفال", price: "15" },
  { id: "graduation", label: "تصوير خريجين", price: "15" },
  { id: "family", label: "تصوير عائلي", price: "20" },
  { id: "birthday", label: "أعياد الميلاد", price: "15" },
  { id: "special", label: "مناسبات خاصة", price: "يُحدد لاحقًا" },
];

const durations = [
  { id: "30", label: "30 دقيقة" },
  { id: "60", label: "ساعة واحدة" },
  { id: "90", label: "ساعة ونصف" },
  { id: "120", label: "ساعتان" },
];

const BookingForm = () => {
  const [selectedType, setSelectedType] = useState("");
  const [selectedDuration, setSelectedDuration] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    notes: "",
  });

  const { availableSlots, isLoading: isSlotsLoading } = useAvailableTimeSlots(
    formData.date,
    parseInt(selectedDuration) || 0
  );

  // Reset selected time when date or duration changes
  const handleDateChange = (date: string) => {
    setFormData({ ...formData, date });
    setSelectedTime("");
  };

  const handleDurationChange = (duration: string) => {
    setSelectedDuration(duration);
    setSelectedTime("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedType || !selectedDuration || !formData.name || !formData.phone || !formData.date || !selectedTime) {
      toast.error("يرجى ملء جميع الحقول المطلوبة واختيار الوقت");
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await supabase.from("bookings").insert({
        customer_name: formData.name,
        customer_phone: formData.phone,
        session_type: selectedType,
        duration: parseInt(selectedDuration),
        booking_date: formData.date,
        booking_time: selectedTime,
        notes: formData.notes || null,
        status: "pending",
      });

      if (error) throw error;

      toast.success("تم إرسال طلب الحجز بنجاح! سنتواصل معك قريبًا");
      await emailjs.send(
  "service_3wmv31f",
  "template_53k1nyj",
  {
    name: formData.name,
    phone: formData.phone,
    sessionType: selectedType,
    duration: `${selectedDuration} دقيقة`,
    date: formData.date,
    time: selectedTime,
    notes: formData.notes || "لا يوجد",
  },
  "tj0x9083KER3BtvGr"
);

      // Reset form
      setSelectedType("");
      setSelectedDuration("");
      setSelectedTime("");
      setFormData({
        name: "",
        phone: "",
        date: "",
        notes: "",
      });
    } catch (error) {
      console.error("Booking error:", error);
      toast.error("حدث خطأ أثناء إرسال الحجز. يرجى المحاولة مرة أخرى");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Get today's date in YYYY-MM-DD format for min date
  const today = new Date().toISOString().split("T")[0];

  return (
    <section id="booking" className="py-24 bg-gradient-warm">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-medium mb-4 block">احجز الآن</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            احجز جلستك التصويرية
          </h2>
          <p className="text-muted-foreground text-lg">
            اختر نوع الجلسة والموعد المناسب، وسنتواصل معك لتأكيد الحجز
          </p>
        </div>

        {/* Booking Form */}
        <div className="max-w-4xl mx-auto bg-card rounded-3xl shadow-medium p-8 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-10">
            {/* Session Type Selection */}
            <SessionTypeSelector
              sessionTypes={sessionTypes}
              selectedType={selectedType}
              onSelect={setSelectedType}
            />

            {/* Duration Selection */}
            <DurationSelector
              durations={durations}
              selectedDuration={selectedDuration}
              onSelect={handleDurationChange}
            />

            {/* Date Selection */}
            <div>
              <label className="block text-lg font-semibold text-foreground mb-4">
                التاريخ المفضل
              </label>
              <div className="relative max-w-xs">
                <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
                <Input
                  type="date"
                  value={formData.date}
                  onChange={(e) => handleDateChange(e.target.value)}
                  min={today}
                  className="pr-12 h-12"
                />
              </div>
            </div>

            {/* Time Slot Selection */}
            <TimeSlotSelector
              availableSlots={availableSlots}
              selectedTime={selectedTime}
              onSelect={setSelectedTime}
              isLoading={isSlotsLoading}
              hasDateSelected={!!formData.date}
              hasDurationSelected={!!selectedDuration}
            />

            {/* Contact Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="relative">
                <label className="block text-sm font-medium text-foreground mb-2">
                  الاسم الكامل *
                </label>
                <div className="relative">
                  <User className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="أدخل اسمك"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="pr-12 h-12"
                  />
                </div>
              </div>

              <div className="relative">
                <label className="block text-sm font-medium text-foreground mb-2">
                  رقم الجوال *
                </label>
                <div className="relative">
                  <Phone className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="tel"
                    placeholder="07xxxxxxxx"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="pr-12 h-12"
                    dir="ltr"
                  />
                </div>
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                ملاحظات إضافية
              </label>
              <div className="relative">
                <MessageSquare className="absolute right-4 top-4 w-5 h-5 text-muted-foreground" />
                <Textarea
                  placeholder="أي تفاصيل إضافية تود مشاركتها معنا..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="pr-12 min-h-[120px] resize-none"
                />
              </div>
            </div>

            {/* Submit Button */}
            <Button 
              type="submit" 
              size="lg" 
              className="w-full h-14 text-lg"
              disabled={isSubmitting}
            >
              {isSubmitting ? "جاري الإرسال..." : "إرسال طلب الحجز"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;
