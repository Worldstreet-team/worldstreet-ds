import { BuyBox } from "@/components/patterns/buy-box-01/buy-box";
import { BACKPACK, BACKPACK_OPTIONS, BACKPACK_PERKS } from "@/components/patterns/buy-box-01/buy-box-01-data";

export default function BuyBoxDemo() {
  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-md p-card">
        <BuyBox {...BACKPACK} options={BACKPACK_OPTIONS} perks={BACKPACK_PERKS} />
      </div>
    </div>
  );
}
