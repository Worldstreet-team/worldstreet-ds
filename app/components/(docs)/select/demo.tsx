import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function SelectDemo() {
  return (
    <div className="flex h-full items-center justify-center p-card">
      <div className="grid w-full max-w-xs gap-stack-sm">
        <Label htmlFor="select-state" className="type-label">
          Delivery state
        </Label>
        <Select defaultValue="lagos">
          <SelectTrigger id="select-state" className="w-full">
            <SelectValue placeholder="Choose a state" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>South West</SelectLabel>
              <SelectItem value="lagos">Lagos</SelectItem>
              <SelectItem value="ogun">Ogun</SelectItem>
              <SelectItem value="oyo">Oyo</SelectItem>
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
              <SelectLabel>Others</SelectLabel>
              <SelectItem value="abuja">Abuja (FCT)</SelectItem>
              <SelectItem value="rivers">Rivers</SelectItem>
              <SelectItem value="kano" disabled>
                Kano, coming soon
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
