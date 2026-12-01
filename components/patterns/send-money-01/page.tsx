import { SendMoneyForm } from "@/components/patterns/send-money-01/send-money-form";

export default function Page() {
  return (
    <div className="flex min-h-svh items-center justify-center p-card">
      <SendMoneyForm balance={250000} />
    </div>
  );
}
