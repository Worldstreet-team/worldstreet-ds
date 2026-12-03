import type { Metadata } from "next";
import { CheckList, DoDont, FoundationPage, FoundationSection, InlineCode as Code, Workflow } from "@/components/foundations/FoundationLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { CHECKS, OPACITIES, SCRIMS, TEXT_CONTRAST } from "@/lib/opacity-tokens";

export const metadata: Metadata = {
  title: "Opacity",
  description: "The WorldStreet opacity roles and scrim: what disabled and dim are for, and why text is never faded.",
};

const percent = (n: number) => `${Math.round(n * 100)}%`;

const Roles = () => (
  <div className="grid gap-stack-md md:grid-cols-2">
    {OPACITIES.map((o) => (
      <Card key={o.name} className="gap-stack-md px-card py-card">
        <div className="flex min-h-24 items-center justify-center gap-stack-md">
          {o.name === "disabled" ? (
            <>
              <Button disabled>Send money</Button>
              <Switch disabled aria-label="Disabled switch" />
            </>
          ) : (
            <div aria-hidden className="h-24 w-40 rounded-sm bg-brand-solid opacity-dim" />
          )}
        </div>
        <div className="flex flex-col gap-1">
          <span className="flex items-baseline justify-between gap-2">
            <code className="font-mono text-12 text-fg">{o.utility}</code>
            <span className="type-label tabular-nums text-fg">{percent(o.value)}</span>
          </span>
          <span className="type-caption text-fg-muted">{o.use}</span>
        </div>
      </Card>
    ))}
  </div>
);

const Scrim = () => (
  <div className="grid gap-stack-md md:grid-cols-2">
    <Card className="relative h-48 items-center justify-center overflow-hidden">
      <p aria-hidden className="type-body px-card text-fg">The page behind a dialog stays visible, but steps back.</p>
      <div aria-hidden className="absolute inset-0 flex items-center justify-center bg-scrim">
        <div className="rounded-panel border border-line-subtle bg-surface-elevated px-card py-card-sm text-fg shadow-modal type-label">Dialog</div>
      </div>
    </Card>
    <dl className="flex flex-col justify-center divide-y divide-line-subtle">
      {SCRIMS.map((s) => (
        <div key={s.theme} className="flex items-baseline justify-between gap-stack-md py-stack-sm">
          <dt className="type-label text-fg">{s.theme === "dark" ? "Dark" : "Light"}</dt>
          <dd className="font-mono text-12 text-fg-muted">
            {s.color} at {percent(s.alpha)}
          </dd>
        </div>
      ))}
    </dl>
  </div>
);

const Text = () => (
  <div className="grid gap-stack-lg md:grid-cols-2">
    {(["dark", "light"] as const).map((theme) => (
      <div key={theme} className="flex flex-col gap-stack-sm">
        <span className="type-overline text-fg-muted">{theme === "dark" ? "Dark" : "Light"}</span>
        <dl className="flex flex-col divide-y divide-line-subtle">
          {TEXT_CONTRAST.filter((c) => c.theme === theme).map((c) => (
            <div key={c.token} className="flex justify-between gap-stack-md py-stack-sm">
              <dt className="font-mono text-12 text-fg-muted">{c.token}</dt>
              <dd className="type-label tabular-nums text-fg">{c.ratio.toFixed(2)}:1</dd>
            </div>
          ))}
        </dl>
      </div>
    ))}
  </div>
);

export default function OpacityPage() {
  return (
    <FoundationPage
      title="Opacity"
      intro={
        <>
          Opacity marks a state. It doesn&apos;t make new colors, and it never fades text for hierarchy. Every number here is read from{" "}
          <Code>tokens/opacity.tokens.json</Code> and the Color tokens.
        </>
      }
      stats={[
        { value: `${OPACITIES.length}`, label: "Roles, besides 0 and 100" },
        { value: percent(OPACITIES[0].value), label: "Disabled" },
        { value: percent(OPACITIES[1].value), label: "Dim" },
        { value: "1", label: "Scrim per theme" },
      ]}
      nav={[
        ["roles", "Roles"],
        ["scrim", "Scrim"],
        ["text", "Text"],
        ["rules", "Do and don't"],
        ["workflow", "Changing opacity"],
      ]}
    >
      <FoundationSection id="roles" title="Roles" intro="Two roles. A state is also shown another way: a disabled attribute, or words.">
        <Roles />
      </FoundationSection>

      <FoundationSection id="scrim" title="Scrim" intro="One color behind every dialog, sheet, drawer and command menu.">
        <Scrim />
      </FoundationSection>

      <FoundationSection id="text" title="Text" intro="Three text colors give the hierarchy, and each stays readable.">
        <Text />
        <CheckList checks={CHECKS} />
      </FoundationSection>

      <FoundationSection id="rules" title="Do and don't" intro="The short version of tokens/README.md.">
        <DoDont
          rules={[
            { good: true, title: "Disable once", text: <><Code>disabled:opacity-disabled</Code> on the control. Nesting it multiplies the fade.</> },
            { good: false, title: "Don't pick a number", text: <>opacity-40 or opacity-70 are off the system. ESLint flags them.</> },
            { good: true, title: "Use text colors", text: <><Code>text-fg-secondary</Code> and <Code>text-fg-muted</Code> for quieter text.</> },
            { good: false, title: "Don't fade text", text: <>text-foreground/40 can fall below 4.5:1. ESLint flags color alpha on text.</> },
            { good: true, title: "Use bg-scrim", text: <>Every overlay gets the same strength, tuned per theme.</> },
            { good: false, title: "Don't dim to hover", text: <>Hover is a gray fill, or text stepping up to <Code>text-fg</Code>.</> },
          ]}
        />
      </FoundationSection>

      <FoundationSection id="workflow" title="Changing opacity" intro="Roles live in tokens/opacity.tokens.json; the scrim in tokens/color.tokens.json.">
        <Workflow
          steps={[
            ["Edit the JSON", "Change a role's value, or the scrim's color and alpha in both themes."],
            ["Run npm run tokens", "Writes the CSS and Figma files, then runs the checks. It also runs before dev and build."],
            ["Commit everything", "Commit the JSON with the generated files. CI runs npm run tokens:check on every pull request."],
          ]}
          note={<>Artwork and animation keep their own values. Full guide: <Code>tokens/README.md</Code>.</>}
        />
      </FoundationSection>
    </FoundationPage>
  );
}
