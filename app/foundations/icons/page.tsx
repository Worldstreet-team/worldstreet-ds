import type { Metadata } from "next";
import {
  BellIcon,
  CaretDownIcon,
  CheckIcon,
  ClockIcon,
  HeartIcon,
  HouseIcon,
  PlusIcon,
  ShieldCheckIcon,
  StarIcon,
  WalletIcon,
  XIcon,
} from "@phosphor-icons/react/ssr";
import { CheckList, DoDont, FoundationPage, FoundationSection, InlineCode as Code, Workflow } from "@/components/foundations/FoundationLayout";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CHECKS, DUOTONE_OPACITY, GRID, MATRIX, MIN_STROKE_PX, STROKE_UNITS, WEIGHTS, type Weight } from "@/lib/icon-tokens";
import { GLYPHS, ICONS, MIN_ICON_PX } from "@/lib/sizing-tokens";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Icons",
  description: "The WorldStreet icon rules: Phosphor, Duotone by default, a weight for each job and size, and sizes tied to the text beside them.",
};

const SPECIMEN: Record<Weight, typeof HouseIcon> = { duotone: WalletIcon, regular: CaretDownIcon, fill: HeartIcon, bold: CheckIcon, light: ShieldCheckIcon };
const SPECIMEN_SIZE: Record<Weight, string> = { duotone: "size-icon-md", regular: "size-icon-md", fill: "size-icon-md", bold: "size-glyph-xs", light: "size-icon-lg" };

const Weights = () => (
  <div className="grid gap-stack-md sm:grid-cols-2 lg:grid-cols-5">
    {WEIGHTS.map(({ weight, use, where }) => {
      const Glyph = SPECIMEN[weight];
      return (
        <Card key={weight} className="gap-stack-md px-card-sm py-card-sm">
          <div className="flex h-24 items-center justify-center text-fg">
            <Glyph weight={weight} aria-hidden className={SPECIMEN_SIZE[weight]} />
          </div>
          <div className="flex flex-col gap-1">
            <span className="flex items-baseline justify-between gap-2">
              <code className="font-mono text-12 text-fg">{weight}</code>
              <span className="type-caption text-fg-muted">{where}</span>
            </span>
            <span className="type-caption text-fg-muted">{use}</span>
          </div>
        </Card>
      );
    })}
  </div>
);

const Matrix = () => (
  <div className="flex flex-col gap-stack-sm">
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Size</TableHead>
          <TableHead>Pairs with</TableHead>
          {MATRIX[0].weights.map((w) => (
            <TableHead key={w.weight} className="text-right">
              {w.weight} ({STROKE_UNITS[w.weight]})
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {MATRIX.map((r) => (
          <TableRow key={r.utility}>
            <TableCell>
              <code className="font-mono text-12 text-fg">{r.utility}</code>
              <span className="type-caption ml-2 text-fg-muted">{r.px}px</span>
            </TableCell>
            <TableCell className="type-caption text-fg-muted">{r.kind === "glyph" ? `Glyph: ${r.use}` : r.style ? `type-${r.style}` : r.use}</TableCell>
            {r.weights.map((w) => (
              <TableCell key={w.weight} className={cn("text-right font-mono text-12 tabular-nums", w.allowed ? "text-fg" : "text-fg-disabled line-through")}>
                {w.stroke.toFixed(2)}px
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
    <p className="type-caption text-fg-muted">
      Stroke = units / {GRID} × size. Struck-through cells are not allowed at that size: under {MIN_STROKE_PX}px the stroke blurs, Bold is kept for 12px glyphs, and Duotone needs an icon size (20px and up). Fill has
      no stroke and is allowed at every size. Duotone adds a {DUOTONE_OPACITY * 100}% layer in the same color.
    </p>
  </div>
);

const Choosing = () => (
  <div className="grid gap-stack-md md:grid-cols-3">
    <Card className="gap-stack-md px-card-sm py-card-sm">
      <span className="type-overline text-fg-muted">Object or glyph</span>
      <div className="flex items-center gap-stack-md text-fg">
        <BellIcon weight="duotone" aria-hidden className="size-icon-md" />
        <ClockIcon weight="duotone" aria-hidden className="size-icon-md" />
        <span className="h-6 w-px bg-line-subtle" aria-hidden />
        <PlusIcon weight="regular" aria-hidden className="size-icon-md" />
        <XIcon weight="regular" aria-hidden className="size-icon-md" />
      </div>
      <span className="type-caption text-fg-muted">
        Things are Duotone. Marks with nothing to fill are Regular; Phosphor&apos;s Duotone plus draws a 20% square behind it.
      </span>
    </Card>
    <Card className="gap-stack-md px-card-sm py-card-sm">
      <span className="type-overline text-fg-muted">State</span>
      <div className="flex items-center gap-stack-md">
        <span className="flex flex-col items-center gap-1 text-fg-muted">
          <HouseIcon weight="duotone" aria-hidden className="size-icon-md" />
          <span className="type-caption">Off</span>
        </span>
        <span className="flex flex-col items-center gap-1 text-brand-text">
          <HouseIcon weight="fill" aria-hidden className="size-icon-md" />
          <span className="type-caption">Selected</span>
        </span>
        <span className="flex flex-col items-center gap-1 text-brand-text">
          <StarIcon weight="fill" aria-hidden className="size-icon-md" />
          <span className="type-caption">Rated</span>
        </span>
      </div>
      <span className="type-caption text-fg-muted">Fill marks state, the same rule as surfaces. Pair it with a color change, not instead of a label.</span>
    </Card>
    <Card className="gap-stack-md px-card-sm py-card-sm">
      <span className="type-overline text-fg-muted">Beside text</span>
      <div className="flex flex-col gap-stack-sm">
        <span className={buttonVariants({ className: "w-fit" })}>
          <PlusIcon weight="regular" aria-hidden />
          Add money
        </span>
        <Badge variant="success" className="w-fit">
          <CheckIcon weight="bold" aria-hidden className="size-glyph-xs" />
          Paid
        </Badge>
      </div>
      <span className="type-caption text-fg-muted">An icon is its text&apos;s line height: 20px beside a label. Glyphs (12 or 16px) are only marks inside controls. Icons sit 8px (gap-icon-gap) from their label.</span>
    </Card>
  </div>
);

export default function IconsPage() {
  const sizes = ICONS.map((i) => `${i.px}`).join(", ");
  const glyphs = GLYPHS.map((g) => `${g.px}`).join(" and ");
  return (
    <FoundationPage
      title="Icons"
      intro={
        <>
          One library, <Code>@phosphor-icons/react</Code>, Duotone by default. Every icon sets its weight, and its size comes from the text beside it. The numbers here are read
          from <Code>tokens/sizing.tokens.json</Code> and <Code>lib/icon-tokens.ts</Code>.
        </>
      }
      stats={[
        { value: "Phosphor", label: "Library" },
        { value: "Duotone", label: "Default weight" },
        { value: `${MIN_ICON_PX}px`, label: `Smallest icon (${sizes}px)` },
        { value: `${glyphs}px`, label: "Glyphs, inside controls only" },
      ]}
      nav={[
        ["weights", "Weights"],
        ["sizes", "Sizes and strokes"],
        ["choosing", "Choosing a weight"],
        ["rules", "Do and don't"],
        ["workflow", "Adding an icon"],
      ]}
    >
      <FoundationSection id="weights" title="Weights" intro="Five weights, each with one job. Thin is never used.">
        <Weights />
      </FoundationSection>

      <FoundationSection id="sizes" title="Sizes and strokes" intro="Airy comes from the space around an icon, not from a bigger icon. Sizes follow the type scale.">
        <Matrix />
        <CheckList checks={CHECKS} />
      </FoundationSection>

      <FoundationSection id="choosing" title="Choosing a weight" intro="Ask what the icon is (an object or a glyph), what state it shows, and how big its text is.">
        <Choosing />
      </FoundationSection>

      <FoundationSection id="rules" title="Do and don't" intro="The short version of tokens/README.md.">
        <DoDont
          rules={[
            { good: true, title: "Set the weight every time", text: <>Phosphor defaults to Regular; <Code>npm run tokens:check</Code> fails a tag without <Code>weight</Code>.</> },
            { good: false, title: "Don't mix icon libraries", text: <>Lucide, Heroicons, Tabler and React Icons are rejected by the check.</> },
            { good: true, title: "Color with text tokens", text: <>Icons use <Code>currentColor</Code>. Gold only on the one gold action.</> },
            { good: false, title: "Don't put an object icon under 20px", text: <>12 and 16px are glyph sizes (<Code>size-glyph-*</Code>) for carets, ×, checks and badge marks only. Buttons size an unsized icon to 20px.</> },
            { good: true, title: "Fill for state", text: <>Switch to <Code>weight=&quot;fill&quot;</Code> when the item is selected, saved or on.</> },
            { good: false, title: "Don't set strokeWidth", text: <>The weight sets the stroke. Bold is for 12px glyphs only; Light for marketing at 32px and up.</> },
          ]}
        />
      </FoundationSection>

      <FoundationSection id="workflow" title="Adding an icon" intro="Find it on phosphoricons.com, then:">
        <Workflow
          steps={[
            ["Import from the ssr entry", "import { WalletIcon } from \"@phosphor-icons/react/ssr\". It works in server and client components."],
            ["Pick the weight", "Object: duotone. Glyph: regular. Selected: fill. 12px glyph: bold. Marketing 32px and up: light if it reads better."],
            ["Size it", "Objects take size-icon-* (20px and up) from the text beside them. Marks inside a control take size-glyph-*. Inside a Button, leave it unsized (20px)."],
            ["Run npm run tokens:check", "Checks the library, that every icon has a weight, and the weight rules for glyphs, Bold and Light."],
          ]}
          note={<>Full guide: <Code>tokens/README.md</Code>, section Icons.</>}
        />
      </FoundationSection>
    </FoundationPage>
  );
}
