import type { Metadata } from "next";
import { CheckList, DoDont, FoundationPage, FoundationSection, InlineCode as Code, Workflow } from "@/components/foundations/FoundationLayout";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import tokens from "@/tokens/breakpoint.tokens.json";

export const metadata: Metadata = {
  title: "Breakpoint",
  description: "The WorldStreet screen breakpoints, and when to use a container query instead.",
};

const steps = Object.entries(tokens.breakpoint).map(([name, t]) => ({ name, rem: t.$value.value, px: t.$value.value * 16, use: t.$description }));
const onGrid = steps.filter((s) => s.px % 8 === 0).length;

export default function BreakpointPage() {
  return (
    <FoundationPage
      title="Breakpoint"
      intro={
        <>
          Screen widths arrange the page. Components respond to the space they are given. Every value here is read from{" "}
          <Code>tokens/breakpoint.tokens.json</Code>.
        </>
      }
      stats={[
        { value: `${steps.length}`, label: "Screen steps" },
        { value: `${steps[0].px}px`, label: "Smallest" },
        { value: `${steps[steps.length - 1].px}px`, label: "Largest" },
        { value: "320px", label: "Narrowest layout to support" },
      ]}
      nav={[
        ["steps", "Steps"],
        ["rules", "Do and don't"],
        ["workflow", "Changing breakpoints"],
      ]}
    >
      <FoundationSection id="steps" title="Steps" intro="Base styles are the phone. Each prefix applies from its width upward.">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Prefix</TableHead>
              <TableHead>From</TableHead>
              <TableHead>rem</TableHead>
              <TableHead>Use for</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {steps.map((s) => (
              <TableRow key={s.name}>
                <TableCell className="font-mono text-12">{s.name}:</TableCell>
                <TableCell className="tabular-nums">{s.px}px</TableCell>
                <TableCell className="tabular-nums">{s.rem}</TableCell>
                <TableCell>{s.use}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <CheckList checks={[{ rule: "Every step is a multiple of 8px", detail: steps.map((s) => s.px).join(", "), passed: onGrid, total: steps.length }]} />
      </FoundationSection>

      <FoundationSection id="rules" title="Do and don't" intro="The short version of tokens/README.md.">
        <DoDont
          rules={[
            { good: true, title: "Write upward", text: <><Code>grid-cols-1 md:grid-cols-3</Code>: one column first, then more.</> },
            { good: false, title: "Don't invent a width", text: <>min-[400px]: and max-md: are off the system. ESLint flags them.</> },
            { good: true, title: "Let components use containers", text: <><Code>@container</Code> and <Code>@sm:</Code> work in a sidebar as well as a full page.</> },
            { good: false, title: "Don't copy widths into JavaScript", text: <>Import them from <Code>lib/breakpoints.ts</Code>.</> },
          ]}
        />
      </FoundationSection>

      <FoundationSection id="workflow" title="Changing breakpoints" intro="tokens/breakpoint.tokens.json is the source.">
        <Workflow
          steps={[
            ["Edit the JSON", "If md, lg or 2xl change, update the matching values in the spacing, typography and sizing tokens; the checks list them."],
            ["Run npm run tokens", "Writes app/breakpoint.css, lib/breakpoints.ts and the Figma file, then runs the checks. It also runs before dev and build."],
            ["Commit everything", "Commit the JSON with the generated files. CI runs npm run tokens:check on every pull request."],
          ]}
          note={<>Full guide: <Code>tokens/README.md</Code>.</>}
        />
      </FoundationSection>
    </FoundationPage>
  );
}
