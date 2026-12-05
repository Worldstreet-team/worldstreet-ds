import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const QUESTIONS = [
  {
    q: "When does the seller get paid?",
    a: "Only after you confirm the order arrived as described. Until then the money waits with us.",
  },
  {
    q: "How long do I have to check an order?",
    a: "72 hours for phones and electronics, 24 hours for everything else.",
  },
  {
    q: "What if the item is not as described?",
    a: "Open a dispute before the check window ends and we hold the payment while we look into it.",
  },
];

export default function AccordionDemo() {
  return (
    <div className="flex h-full items-center justify-center p-card">
      <Accordion type="single" collapsible defaultValue="q-0" className="w-full max-w-md">
        {QUESTIONS.map((item, index) => (
          <AccordionItem key={item.q} value={`q-${index}`}>
            <AccordionTrigger>{item.q}</AccordionTrigger>
            <AccordionContent>{item.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
