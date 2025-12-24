import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "What is mobile top-up?",
    answer: "Mobile top-up is the process of adding balance to a prepaid phone that has run out of credit. When the balance reaches the phone, it will be available to make calls, send messages or surf the internet. You may know it as airtime recharge, mobile load, balance, refill, minutes, or credit."
  },
  {
    question: "How fast is the delivery?",
    answer: "99% of mobile recharges sent online arrive in just 3 seconds! Once purchased, the credit is almost instantly available on the recipient's phone."
  },
  {
    question: "Can I send recharge from abroad?",
    answer: "Yes! This is an international top-up service so you can send mobile top-up from Saudi Arabia, UAE, USA, UK, Canada, or any other country in the world to Pakistan."
  },
  {
    question: "Which networks are supported?",
    answer: "We support all major Pakistani networks including Jazz, Telenor, Zong, and Ufone. You can send data bundles, call packages, or direct balance top-up."
  },
  {
    question: "Can I also send data bundles?",
    answer: "Yes, you can recharge data to any mobile number. You can send them a bundle (plan) that includes MB or GB allowance, or send regular mobile recharge that they can use to purchase data."
  },
  {
    question: "What payment methods are accepted?",
    answer: "We support all major payment methods including credit cards, debit cards, bank transfer, JazzCash, Easypaisa, and wallet balance. Payment is secure and encrypted."
  },
  {
    question: "How do I request a top-up from someone?",
    answer: "Use our 'Request Top-up' feature to create a request link. Share this link with your friend or family member via WhatsApp, SMS, or email. They can fulfill your request with just a few clicks!"
  },
  {
    question: "Are there any discounts or promotions?",
    answer: "Yes! We regularly offer promotional discounts and cashback offers. Create an account to earn points on every transaction and receive exclusive promotional codes."
  }
];

export function FAQSection() {
  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 text-sm font-medium text-primary mb-4">
            <HelpCircle className="h-4 w-4" />
            Frequently Asked Questions
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Have a question about mobile recharge?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Find answers to the most common questions about sending mobile top-up
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-card border rounded-xl px-6 data-[state=open]:shadow-md transition-shadow"
              >
                <AccordionTrigger className="text-left font-semibold hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
