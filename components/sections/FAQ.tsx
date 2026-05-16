import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How often should I have my AC serviced?",
    answer: "We recommend professional maintenance at least once a year—ideally in the spring before the heavy cooling season begins. Regular service helps prevent breakdowns, improves efficiency, and extends the life of your unit."
  },
  {
    question: "What are the signs my AC needs repair?",
    answer: "Common signs include warm air coming from vents, weak airflow, strange noises (squealing or grinding), unusual odors, or frequent cycling. If you notice a sudden spike in your utility bills, it&apos;s also time for a check-up."
  },
  {
    question: "How long does a typical AC installation take?",
    answer: "Most residential AC installations can be completed in a single day. Complex replacements or systems requiring new ductwork may take 2-3 days. We always provide a clear timeline during our initial estimate."
  },
  {
    question: "Do you offer emergency HVAC services?",
    answer: "Yes! We provide emergency HVAC repairs across Fresno and the Central Valley. We know how dangerous the heat can be, so we prioritize emergency calls for households without cooling."
  },
  {
    question: "What financing options do you provide?",
    answer: "We offer several flexible financing plans to fit your budget, including low-interest and no-interest options for qualified buyers. This allows you to get the comfort you need now and pay over time."
  }
];

export const FAQ = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-primary mb-6">
              Frequently Asked <span className="text-secondary">Questions</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Have questions about your HVAC system? We&apos;ve got answers. If you don&apos;t see your question here, feel free to call us.
            </p>
          </div>

          <Accordion className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="border border-border rounded-2xl px-6 py-2 shadow-sm hover:shadow-md transition-shadow"
              >
                <AccordionTrigger className="text-left font-bold text-lg text-primary hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed text-base pt-2 pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};
