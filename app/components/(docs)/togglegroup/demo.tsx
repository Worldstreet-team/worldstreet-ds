import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const PHOTOS = [
  { value: "front", src: "/patterns/product-gallery-01/backpack-front.webp", label: "Front" },
  { value: "outdoors", src: "/patterns/product-gallery-01/backpack-outdoors.webp", label: "Outdoors" },
  { value: "detail", src: "/patterns/product-gallery-01/backpack-detail.webp", label: "Strap detail" },
];

export default function ToggleGroupDemo() {
  return (
    <div className="flex h-full items-center justify-center p-card">
      <div className="grid gap-stack-lg">
        <div className="grid gap-stack-sm">
          <p id="tg-size" className="type-label text-fg">Size</p>
          <ToggleGroup type="single" defaultValue="25" aria-labelledby="tg-size">
            <ToggleGroupItem value="20">20 L</ToggleGroupItem>
            <ToggleGroupItem value="25">25 L</ToggleGroupItem>
            <ToggleGroupItem value="30" disabled>30 L</ToggleGroupItem>
          </ToggleGroup>
        </div>
        <div className="grid gap-stack-sm">
          <p id="tg-photo" className="type-label text-fg">Photo</p>
          <ToggleGroup type="single" variant="tile" size="lg" defaultValue="front" aria-labelledby="tg-photo">
            {PHOTOS.map((photo) => (
              <ToggleGroupItem key={photo.value} value={photo.value} aria-label={photo.label}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo.src} alt="" />
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
        <div className="grid gap-stack-sm">
          <p id="tg-extras" className="type-label text-fg">Extras</p>
          <ToggleGroup type="multiple" defaultValue={["wrap"]} aria-labelledby="tg-extras">
            <ToggleGroupItem value="wrap">Gift wrap</ToggleGroupItem>
            <ToggleGroupItem value="insure">Insurance</ToggleGroupItem>
          </ToggleGroup>
        </div>
      </div>
    </div>
  );
}
