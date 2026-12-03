import type { Metadata } from "next";
import { Bell as BellIcon, Check as CheckIcon, Home as HomeIcon, Plus as PlusIcon, Star as StarIcon } from "reicon-react";
import { CheckList, DoDont, FoundationPage, FoundationSection, InlineCode as Code, Workflow } from "@/components/foundations/FoundationLayout";
import { IconGallery } from "@/components/foundations/IconGallery";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CHECKS, GRID, MATRIX, WEIGHTS } from "@/lib/icon-tokens";
import { GLYPHS, ICONS, MIN_ICON_PX } from "@/lib/sizing-tokens";

export const metadata: Metadata = {
  title: "Icons",
  description: "The WorldStreet icon rules: reicon in two styles, Outline and Filled, the essential set, and sizes tied to the text beside them.",
};

const Matrix = () => (
  <div className="flex flex-col gap-stack-sm">
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Size</TableHead>
          <TableHead>Pairs with</TableHead>
          <TableHead className="text-right">strokeWidth</TableHead>
          <TableHead className="text-right">Line on screen</TableHead>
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
            <TableCell className="text-right font-mono text-12 tabular-nums">{r.units}</TableCell>
            <TableCell className="text-right font-mono text-12 tabular-nums">{r.stroke.toFixed(2)}px</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
    <p className="type-caption text-fg-muted">Line = strokeWidth / {GRID} × size. Filled shapes have no line to thin out.</p>
  </div>
);

const Choosing = () => (
  <div className="grid gap-stack-md md:grid-cols-2">
    <Card className="gap-stack-md px-card-sm py-card-sm">
      <span className="type-overline text-fg-muted">State</span>
      <div className="flex items-center gap-stack-md">
        <span className="flex flex-col items-center gap-1 text-fg-muted">
          <HomeIcon aria-hidden className="size-icon-md" />
          <span className="type-caption">Off</span>
        </span>
        <span className="flex flex-col items-center gap-1 text-brand-text">
          <HomeIcon weight="Filled" aria-hidden className="size-icon-md" />
          <span className="type-caption">Selected</span>
        </span>
        <span className="flex flex-col items-center gap-1 text-brand-text">
          <StarIcon weight="Filled" aria-hidden className="size-icon-md" />
          <span className="type-caption">Rated</span>
        </span>
        <span className="flex flex-col items-center gap-1 text-fg-muted">
          <BellIcon aria-hidden className="size-icon-md" />
          <span className="type-caption">Quiet</span>
        </span>
      </div>
      <span className="type-caption text-fg-muted">Filled marks state. Pair it with a color change, not instead of a label.</span>
    </Card>
    <Card className="gap-stack-md px-card-sm py-card-sm">
      <span className="type-overline text-fg-muted">Beside text</span>
      <div className="flex flex-col gap-stack-sm">
        <span className={buttonVariants({ className: "w-fit" })}>
          <PlusIcon aria-hidden />
          Add money
        </span>
        <Badge variant="success" className="w-fit">
          <CheckIcon strokeWidth={2} aria-hidden className="size-glyph-xs" />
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
          One library, <Code>reicon-react</Code>, in two styles: Outline at rest, Filled for state. An icon&apos;s size comes from the text beside it. The sizes here are
          read from <Code>tokens/sizing.tokens.json</Code>.
        </>
      }
      stats={[
        { value: "Reicon", label: "Library" },
        { value: `${WEIGHTS.length}`, label: "Styles: Outline, Filled" },
        { value: `${MIN_ICON_PX}px`, label: `Smallest icon (${sizes}px)` },
        { value: `${glyphs}px`, label: "Glyphs, inside controls only" },
      ]}
      nav={[
        ["essentials", "Essential set"],
        ["styles", "Outline and Filled"],
        ["sizes", "Sizes"],
        ["rules", "Do and don't"],
        ["workflow", "Adding an icon"],
      ]}
    >
      <FoundationSection id="essentials" title="Essential set" intro="Reach for these first, so the same idea always looks the same.">
        <IconGallery />
      </FoundationSection>

      <FoundationSection id="styles" title="Outline and Filled" intro={WEIGHTS.map((w) => `${w.weight}: ${w.use}`).join(" ")}>
        <Choosing />
      </FoundationSection>

      <FoundationSection id="sizes" title="Sizes" intro="Airy comes from the space around an icon, not from a bigger icon. Sizes follow the type scale.">
        <Matrix />
        <CheckList checks={CHECKS} />
      </FoundationSection>

      <FoundationSection id="rules" title="Do and don't" intro="The short version of tokens/README.md.">
        <DoDont
          rules={[
            { good: true, title: "Always give a size", text: <>Reicon draws at 24px unless sized. Use <Code>size-icon-*</Code>, or let a Button or Chip size it.</> },
            { good: false, title: "Don't mix icon libraries", text: <>Phosphor, Lucide, Heroicons, Tabler and React Icons are rejected by the check.</> },
            { good: true, title: "Filled for state", text: <>Switch to <Code>weight=&quot;Filled&quot;</Code> when the item is selected, saved or on.</> },
            { good: false, title: "Don't put an object icon under 20px", text: <>12 and 16px are glyph sizes (<Code>size-glyph-*</Code>) for carets, ×, checks and badge marks only.</> },
            { good: true, title: "Color with text tokens", text: <>Icons use <Code>currentColor</Code>. Gold only on the one gold action.</> },
            { good: false, title: "Don't tune the line", text: <>The only <Code>strokeWidth</Code> is 2 on 12px glyphs, to keep a 1px line.</> },
          ]}
        />
      </FoundationSection>

      <FoundationSection id="workflow" title="Adding an icon" intro="Find it on reicon.dev, then:">
        <Workflow
          steps={[
            ["Import it with an Icon alias", "import { Wallet as WalletIcon } from \"reicon-react\". Names like Card and Link would otherwise clash with components."],
            ["Leave it Outline", "Add weight=\"Filled\" only for a selected or on state."],
            ["Size it", "Objects take size-icon-* from the text beside them. Marks inside a control take size-glyph-*; at 12px add strokeWidth={2}."],
            ["Run npm run tokens:check", "Checks the library, the alias, the style names and the 12px rule."],
          ]}
          note={<>Full guide: <Code>tokens/README.md</Code>, section Icons.</>}
        />
      </FoundationSection>
    </FoundationPage>
  );
}
