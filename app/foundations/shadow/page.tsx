import type { Metadata } from "next";
import { CheckList, DoDont, FoundationPage, FoundationSection, InlineCode as Code, Workflow } from "@/components/foundations/FoundationLayout";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CHECKS, GRID_PX, SHADOWS } from "@/lib/shadow-tokens";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Shadow",
  description: "The WorldStreet shadows: three roles for floating layers, their values in dark and light, and when not to use one.",
};

// literal class names so tailwind generates them
const CLASS: Record<string, string> = { raised: "shadow-raised", overlay: "shadow-overlay", modal: "shadow-modal" };

const Roles = () => (
  <div className="grid gap-stack-md md:grid-cols-3">
    {SHADOWS.map((s) => (
      <div key={s.name} className="flex flex-col gap-stack-md">
        <div className="flex h-40 items-center justify-center">
          <div className={cn("h-16 w-32 rounded-panel border border-line-subtle bg-surface-elevated", CLASS[s.name])} />
        </div>
        <div className="flex flex-col gap-1">
          <code className="font-mono text-12 text-fg">{s.utility}</code>
          <span className="type-caption text-fg-muted">{s.use}</span>
        </div>
      </div>
    ))}
  </div>
);

const Values = () => (
  <Table>
    <TableHeader>
      <TableRow>
        <TableHead>Role</TableHead>
        <TableHead>Offset y</TableHead>
        <TableHead>Blur</TableHead>
        <TableHead>Spread</TableHead>
        <TableHead>Dark, black</TableHead>
        <TableHead>Light, zinc-950</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {SHADOWS.map((s) => (
        <TableRow key={s.name}>
          <TableCell className="font-mono text-12">{s.name}</TableCell>
          <TableCell className="tabular-nums">{s.y}px</TableCell>
          <TableCell className="tabular-nums">{s.blur}px</TableCell>
          <TableCell className="tabular-nums">{s.spread}px</TableCell>
          <TableCell className="tabular-nums">{Math.round(s.dark * 100)}%</TableCell>
          <TableCell className="tabular-nums">{Math.round(s.light * 100)}%</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
);

const Anatomy = () => (
  <div className="grid gap-stack-md md:grid-cols-3">
    {(
      [
        ["Shadow only", "shadow-overlay", "In dark the edge nearly disappears."],
        ["Edge and surface", "border border-line-subtle bg-surface-elevated", "The layer is already separate."],
        ["All three", "border border-line-subtle bg-surface-elevated shadow-overlay", "The shadow adds depth. This is the rule."],
      ] as const
    ).map(([title, classes, note]) => (
      <Card key={title} className="items-center gap-stack-md py-card">
        <div className={cn("h-16 w-32 rounded-panel", classes)} />
        <div className="flex flex-col items-center gap-1 px-card-sm text-center">
          <span className="type-label text-fg">{title}</span>
          <span className="type-caption text-fg-muted">{note}</span>
        </div>
      </Card>
    ))}
  </div>
);

export default function ShadowPage() {
  return (
    <FoundationPage
      title="Shadow"
      intro={
        <>
          A shadow says one thing: this floats above the page. There are {SHADOWS.length} roles, and nothing in the page flow uses them. Every number here is
          read from <Code>tokens/shadow.tokens.json</Code>.
        </>
      }
      stats={[
        { value: `${SHADOWS.length}`, label: "Roles" },
        { value: "2", label: "Themes" },
        { value: `${GRID_PX}px`, label: "Grid" },
        { value: "1px", label: "Edge on every floating layer" },
      ]}
      nav={[
        ["roles", "Roles"],
        ["edge", "Edge first"],
        ["values", "Values"],
        ["rules", "Do and don't"],
        ["workflow", "Changing shadows"],
      ]}
    >
      <FoundationSection id="roles" title="Roles" intro="Pick by what the thing is, not by how strong you want it to look.">
        <Roles />
      </FoundationSection>

      <FoundationSection
        id="edge"
        title="Edge first"
        intro="A floating layer is separated by its surface and its 1px edge. The shadow supports them, and forced-colors mode removes it."
      >
        <Anatomy />
      </FoundationSection>

      <FoundationSection id="values" title="Values" intro="One layer each, the same geometry in both themes; only the color and strength change.">
        <Values />
        <CheckList checks={CHECKS} />
      </FoundationSection>

      <FoundationSection id="rules" title="Do and don't" intro="The short version of tokens/README.md.">
        <DoDont
          rules={[
            { good: true, title: "Shadow what floats", text: <>Menus, popovers, toasts, sheets, dialogs and floating bars.</> },
            { good: false, title: "Don't shadow the page", text: <>Cards, fields, chips, buttons, rows and media tiles are outlined or plain.</> },
            { good: true, title: "Keep the edge", text: <>Pair the shadow with <Code>bg-popover</Code> and a <Code>line-subtle</Code> border.</> },
            { good: false, title: "Don't draw borders with it", text: <>Use <Code>border</Code> or <Code>inset-ring</Code>, never a zero-blur shadow.</> },
            { good: true, title: "Use drop-shadow when clipped", text: <>Squircle shapes take <Code>drop-shadow-overlay</Code> or <Code>drop-shadow-modal</Code>.</> },
            { good: false, title: "Don't glow or lift", text: <>No colored shadows, no shadow that appears or grows on hover. Tooltips have none.</> },
          ]}
        />
      </FoundationSection>

      <FoundationSection id="workflow" title="Changing shadows" intro="tokens/shadow.tokens.json is the only file to edit.">
        <Workflow
          steps={[
            ["Edit the JSON", `Change a value in both themes. Offsets, blur and spread stay on the ${GRID_PX}px grid.`],
            ["Run npm run tokens", "Writes app/shadow.css and the Figma files, then runs the checks. It also runs before dev and build."],
            ["Commit everything", "Commit the JSON with the generated files. CI runs npm run tokens:check on every pull request."],
          ]}
          note={<>Full guide: <Code>tokens/README.md</Code>.</>}
        />
      </FoundationSection>
    </FoundationPage>
  );
}
