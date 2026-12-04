import { BuyBox } from "@/components/patterns/buy-box-01/buy-box";
import { BACKPACK, BACKPACK_OPTIONS, BACKPACK_PERKS } from "@/components/patterns/buy-box-01/buy-box-01-data";

export default function Page() {
  return (
    <main className="mx-auto max-w-md p-card">
      <BuyBox {...BACKPACK} options={BACKPACK_OPTIONS} perks={BACKPACK_PERKS} />
    </main>
  );
}
