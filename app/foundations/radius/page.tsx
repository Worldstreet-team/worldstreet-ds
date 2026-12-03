import type { Metadata } from "next";
import type { ReactNode } from "react";
import { CheckList, DoDont, FoundationPage, FoundationSection, InlineCode as Code, Workflow } from "@/components/foundations/FoundationLayout";
import { NestedRadius } from "@/components/foundations/NestedRadius";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CHECKS, NESTED, NESTED_MIN_PX, PRIMITIVES, ROLES, RULE, SHADCN_ALIAS, role } from "@/lib/radius-tokens";

export const metadata: Metadata = {
  title: "Radius",
  description: "The WorldStreet corner radius system: the scale, the five roles, nested corners, the pill and the rules.",
};

const ROLE_OF = Object.fromEntries(ROLES.map((r) => [r.primitive, r.name]));

const Scale = () => (
  <div className="grid grid-cols-2 gap-stack-md sm:grid-cols-3 lg:grid-cols-5">
    {PRIMITIVES.map((p) => (
      <figure key={p.name} className="flex flex-col gap-stack-sm">
        <div className="relative aspect-square overflow-hidden rounded-xs inset-ring inset-ring-line-subtle">
          <div className="absolute top-4 left-4 size-48 bg-brand-bg-subtle inset-ring inset-ring-brand-border" style={{ borderTopLeftRadius: `var(${p.cssVar})` }} />
        </div>
        <figcaption className="flex flex-col">
          <span className="flex items-baseline justify-between gap-2">
            <code className="font-mono text-12 text-fg">{p.utility}</code>
            <span className="type-label tabular-nums text-fg">{p.px === null ? "full" : `${p.px}px`}</span>
          </span>
          <span className="type-caption text-fg-muted">{ROLE_OF[p.name] ? `rounded-${ROLE_OF[p.name]}` : " "}</span>
        </figcaption>
      </figure>
    ))}
  </div>
);

// labels which role each part of the specimen uses
const Tag = ({ children }: { children: ReactNode }) => <span className="type-caption rounded-xs bg-fg px-1 font-mono text-canvas">{children}</span>;

const Roles = () => (
  <div className="grid gap-stack-lg lg:grid-cols-[1fr_18rem]">
    <Card className="items-center justify-center px-card py-card sm:p-12">
      <div role="presentation" className="flex w-full max-w-md flex-col gap-stack-md rounded-dialog bg-surface-elevated p-card shadow-modal inset-ring inset-ring-line-subtle">
        <div className="flex items-center justify-between gap-2">
          <span className="type-heading-4 text-fg">Send money</span>
          <Tag>rounded-dialog {role("dialog").px}</Tag>
        </div>
        <Card className="gap-stack-xs py-card-sm">
          <CardHeader className="px-card-sm">
            <CardTitle className="type-label flex items-center justify-between gap-2">
              Ada Okafor
              <Badge variant="success">Verified</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-stack-xs px-card-sm">
            <span className="type-caption text-fg-muted">GTBank •••• 4021</span>
            <Tag>rounded-card {role("card").px} · rounded-pill</Tag>
          </CardContent>
        </Card>
        <div className="flex flex-col gap-stack-sm">
          <Input aria-label="Amount" defaultValue="₦ 25,000.00" />
          <div className="flex gap-stack-sm">
            <Button className="flex-1">Send</Button>
            <Button variant="outline">Cancel</Button>
          </div>
          <Tag>field rounded-control {role("control").px} · buttons rounded-pill</Tag>
        </div>
        <div className="flex flex-col gap-1 self-end rounded-panel bg-surface-elevated p-1 shadow-overlay inset-ring inset-ring-line-subtle">
          {["Schedule", "Split"].map((item) => (
            <span key={item} className="type-body-sm flex h-control-sm items-center rounded-md px-control-x-sm text-fg hover:bg-surface-strong">
              {item}
            </span>
          ))}
          <Tag>rounded-panel {role("panel").px}</Tag>
        </div>
      </div>
    </Card>
    <ul className="flex flex-col divide-y divide-line-subtle">
      {ROLES.map((r) => (
        <li key={r.name} className="flex flex-col gap-1 py-stack-sm first:pt-0">
          <span className="flex items-baseline justify-between gap-2">
            <code className="font-mono text-12 text-fg">{r.utility}</code>
            <span className="type-label tabular-nums text-fg">{r.px === null ? "full" : `${r.px}px`}</span>
          </span>
          <span className="type-caption text-fg-muted">
            {r.use} Points at <Code>rounded-{r.primitive}</Code>.
          </span>
        </li>
      ))}
      <li className="type-caption py-stack-sm text-fg-muted">
        shadcn components read <Code>--radius</Code>, which points at <Code>{SHADCN_ALIAS}</Code>.
      </li>
    </ul>
  </div>
);

const Nested = () => (
  <div className="flex flex-col gap-stack-lg">
    <NestedRadius />
    <Table>
      <TableHeader>
        <TableRow>
          {["Outer", "Inset", "Inner", "Example", "Check"].map((h) => (
            <TableHead key={h}>{h}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {NESTED.map((n) => (
          <TableRow key={`${n.outer}-${n.insetPx}`}>
            <TableCell className="font-mono text-12">
              rounded-{n.outer} ({n.outerPx})
            </TableCell>
            <TableCell className="tabular-nums">{n.insetPx}px</TableCell>
            <TableCell className="font-mono text-12">
              rounded-{n.inner} ({n.innerPx})
            </TableCell>
            <TableCell className="whitespace-normal text-fg-secondary">{n.example}</TableCell>
            <TableCell>
              <Badge variant={n.pass ? "success" : "destructive"}>{n.pass ? "pass" : "fail"}</Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </div>
);

const Pill = () => (
  <div className="grid gap-stack-md md:grid-cols-2">
    <Card className="gap-stack-md px-card py-card">
      <Badge variant="success" className="w-fit">
        One spelling
      </Badge>
      <div className="flex flex-wrap items-center gap-stack-sm">
        <Badge>New</Badge>
        <span className={buttonVariants({ variant: "outline" })}>Follow</span>
        <Avatar>
          <AvatarFallback>AO</AvatarFallback>
        </Avatar>
      </div>
      <p className="type-body-sm text-fg-secondary">
        <Code>rounded-pill</Code> or <Code>rounded-full</Code>; in a style, <Code>var(--radius-pill)</Code>.
      </p>
    </Card>
    <Card className="gap-stack-md px-card py-card">
      <Badge variant="destructive" className="w-fit">
        Not these
      </Badge>
      <p className="type-body-sm text-fg-secondary">
        50%, 999px, 9999px and 100px all draw a pill, and the audits found {37 + 101} of them hand-written across the two earlier versions. ESLint now flags
        each one, in class names and in <Code>style</Code>.
      </p>
    </Card>
  </div>
);

export default function RadiusPage() {
  return (
    <FoundationPage
      title="Radius"
      intro={
        <>
          Corners on the same 4px grid as spacing and sizing: multiples of {RULE.multiplePx}px up to {RULE.maxHalfStepPx}px, then {RULE.extraPx.join(", ")}px,
          then fully round. Components name a role, and the radius is the same on app and marketing pages. Every number here is read from{" "}
          <Code>tokens/radius.tokens.json</Code>.
        </>
      }
      stats={[
        { value: String(PRIMITIVES.length), label: "Steps, including full" },
        { value: String(ROLES.length), label: "Roles" },
        { value: `${NESTED_MIN_PX}px`, label: "Smallest nested corner" },
        { value: "1", label: "Way to write a pill" },
      ]}
      nav={[
        ["scale", "Scale"],
        ["roles", "Roles"],
        ["nested", "Nested corners"],
        ["pill", "Pill"],
        ["rules", "Do and don't"],
        ["workflow", "Changing radii"],
      ]}
    >
      <FoundationSection id="scale" title="Scale" intro="Each tile draws one corner at real size, so you can compare them side by side.">
        <Scale />
      </FoundationSection>

      <FoundationSection id="roles" title="Roles" intro="The five roles in one screen: a dialog holding a card, a field, buttons, a badge and a menu.">
        <Roles />
      </FoundationSection>

      <FoundationSection
        id="nested"
        title="Nested corners"
        intro={`When a child sits in its parent's corner, its radius is the outer radius minus the gap, never under ${NESTED_MIN_PX}px. Equal radii make the gap bulge at the corners. Content inside a body, like the buttons in the dialog above, isn't concentric and keeps its role.`}
      >
        <Nested />
      </FoundationSection>

      <FoundationSection id="pill" title="Pill" intro="Fully round has one name.">
        <Pill />
        <CheckList checks={CHECKS} />
      </FoundationSection>

      <FoundationSection id="rules" title="Do and don't" intro="The short version of tokens/README.md.">
        <DoDont
          rules={[
            { good: true, title: "Name the job", text: <>A button is <Code>rounded-pill</Code>, a field or icon button <Code>rounded-control</Code>, a menu <Code>rounded-panel</Code>, a card <Code>rounded-card</Code>.</> },
            { good: false, title: "Don't copy a Tailwind radius by name", text: <>Here rounded-lg is 16px, not 8px. Pick by role or by the scale above.</> },
            { good: true, title: "Shrink corners as you nest", text: <>A child sitting in its parent&rsquo;s corner gets outer − inset, never under {NESTED_MIN_PX}px. The calculator does the math.</> },
            { good: false, title: "Don't use arbitrary radii", text: <>rounded-[14px] is off the scale. Container-relative values like <Code>rounded-[2.4cqw]</Code> are fine.</> },
            { good: true, title: "Build tails from the scale", text: <>A chat bubble is <Code>rounded-2xl rounded-bl-xs</Code>, not a 6px corner.</> },
            { good: false, title: "Don't change radius by surface", text: <>A card is the same shape on a landing page and in the app.</> },
          ]}
        />
      </FoundationSection>

      <FoundationSection id="workflow" title="Changing radii" intro="tokens/radius.tokens.json is the only file to edit.">
        <Workflow
          steps={[
            ["Edit the JSON", "Point a role at another step. Keep every role on its own step, and update the nested pairs if a role changes."],
            ["Run npm run tokens", "Writes app/radius.css and the Figma file, then checks the scale, the roles and every nested pair. It also runs before dev and build."],
            ["Commit everything", "Commit the JSON with the generated files. CI runs npm run tokens:check on every pull request."],
          ]}
          note={<>Full guide: <Code>tokens/README.md</Code>.</>}
        />
      </FoundationSection>
    </FoundationPage>
  );
}
