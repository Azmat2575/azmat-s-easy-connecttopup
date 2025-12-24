import { Card } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Ahmed Khan",
    location: "Riyadh, Saudi Arabia",
    avatar: "AK",
    rating: 5,
    text: "Been using Azmat's Recharge Hub for 2 years. Best rates and instant delivery to my family in Lahore. Highly recommended!",
  },
  {
    id: 2,
    name: "Fatima Bibi",
    location: "Jeddah, Saudi Arabia",
    avatar: "FB",
    rating: 5,
    text: "The money transfer feature is amazing. My parents in Karachi receive money instantly via Easypaisa. No more waiting!",
  },
  {
    id: 3,
    name: "Muhammad Ali",
    location: "Dammam, Saudi Arabia",
    avatar: "MA",
    rating: 5,
    text: "Finally a service that understands Pakistani expats. Jazz recharge for my whole family with just one click. Mashallah!",
  },
  {
    id: 4,
    name: "Saima Noor",
    location: "Dubai, UAE",
    avatar: "SN",
    rating: 5,
    text: "Customer support is excellent. Had an issue once and it was resolved in minutes via WhatsApp. Very professional.",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">
            Trusted by Thousands
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            See what our customers from Saudi Arabia and around the world say about us
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((testimonial, index) => (
            <Card
              key={testimonial.id}
              variant="elevated"
              className="p-6 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Quote Icon */}
              <Quote className="h-8 w-8 text-primary/20 mb-4" />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-warning text-warning" />
                ))}
              </div>

              {/* Text */}
              <p className="text-sm text-muted-foreground mb-6">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t">
                <div className="h-10 w-10 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground font-semibold text-sm">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-semibold text-sm">{testimonial.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {testimonial.location}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
