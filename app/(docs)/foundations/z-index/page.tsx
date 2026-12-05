import type { Metadata } from "next";
import { CheckList, DoDont, FoundationPage, FoundationSection, InlineCode as Code, Workflow } from "@/components/foundations/FoundationLayout";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import tokens from "@/tokens/z-index.tokens.json";

export const metadata: Metadata = {
  title: "Z-index",
  description: "The WorldStreet page layers: seven named levels, and how stacking inside a component stays local.",
};

const cfg = tokens.$extensions["ws.z"];
const set = tokens.z as Record<string, { $value: number; $description: string }>;
const layers = cfg.roles.map((name) => ({ name, value: set[name].$value, use: set[name].$description }));
const spaced = layers.filter((l, i) => l.value === (i + 1) * cfg.step).length;

export default function ZIndexPage() {
  return (
    <FoundationPage
      title="Z-index"
      intro={
        <>
          A short list of page layers, so nothing has to be outbid with a bigger number. Every value here is read from <Code>tokens/z-index.tokens.json</Code>.
        </>
      }
      stats={[
        { value: `${layers.length}`, label: "Page layers" },
        { value: `${cfg.step}`, label: "Apart" },
        { value: "-1 to 3", label: "Inside a component" },
        { value: `${layers[layers.length - 1].value}`, label: "Highest: the skip link" },
      ]}
      nav={[
        ["layers", "Layers"],
        ["rules", "Do and don't"],
        ["workflow", "Changing layers"],
      ]}
    >
      <FoundationSection id="layers" title="Layers" intro="Lowest first. Inside one layer, what comes later in the document is on top.">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Class</TableHead>
              <TableHead>Value</TableHead>
              <TableHead>Use for</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {layers.map((l) => (
              <TableRow key={l.name}>
                <TableCell className="font-mono text-12">z-{l.name}</TableCell>
                <TableCell className="tabular-nums">{l.value}</TableCell>
                <TableCell>{l.use}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <CheckList checks={[{ rule: `Layers are ${cfg.step} apart`, detail: layers.map((l) => l.value).join(", "), passed: spaced, total: layers.length }]} />
      </FoundationSection>

      <FoundationSection id="rules" title="Do and don't" intro="The short version of tokens/README.md.">
        <DoDont
          rules={[
            { good: true, title: "Name the layer", text: <>A sheet is <Code>z-overlay</Code>, a menu is <Code>z-popover</Code>.</> },
            { good: false, title: "Don't pick a bigger number", text: <>z-50 and z-[999] are off the system. ESLint flags them.</> },
            { good: true, title: "Keep local order local", text: <>Use -1 to 3 inside a component, under <Code>isolate</Code> if it could leak.</> },
            { good: false, title: "Don't trap an overlay", text: <>Render it in a portal or the top layer, so a parent can&apos;t clip or cover it.</> },
          ]}
        />
      </FoundationSection>

      <FoundationSection id="workflow" title="Changing layers" intro="tokens/z-index.tokens.json is the only file to edit.">
        <Workflow
          steps={[
            ["Edit the JSON", `Keep the order, ${cfg.step} apart, with the skip link on top.`],
            ["Run npm run tokens", "Writes app/z-index.css and the Figma file, then runs the checks. It also runs before dev and build."],
            ["Commit everything", "Commit the JSON with the generated files. CI runs npm run tokens:check on every pull request."],
          ]}
          note={<>Full guide: <Code>tokens/README.md</Code>.</>}
        />
      </FoundationSection>
    </FoundationPage>
  );
}
