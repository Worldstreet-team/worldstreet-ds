import type { Metadata } from "next";
import { CheckList, DoDont, FoundationPage, FoundationSection, InlineCode as Code, Workflow } from "@/components/foundations/FoundationLayout";
import { MotionPreview } from "@/components/foundations/MotionPreview";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import tokens from "@/tokens/motion.tokens.json";

export const metadata: Metadata = {
  title: "Motion",
  description: "The WorldStreet durations, easing curves and springs, and how motion behaves when someone asks for less of it.",
};

const cfg = tokens.$extensions["ws.motion"];
const durations = Object.entries(tokens.duration).map(([name, t]) => ({ name, ms: t.$value.value, use: t.$description }));
const easings = Object.entries(tokens.easing).map(([name, t]) => ({ name, curve: t.$value.join(", "), use: t.$description }));
const ui = durations.filter((d) => !cfg.loops.includes(d.name));

// literal class names so tailwind generates them
const DURATION: Record<string, string> = { fast: "duration-fast", standard: "duration-standard", slow: "duration-slow", considered: "duration-considered" };
const EASE: Record<string, string> = { standard: "ease-standard", exit: "ease-exit", "in-out": "ease-in-out" };

const onStep = durations.filter((d) => d.ms % cfg.stepMs === 0).length;

export default function MotionPage() {
  return (
    <FoundationPage
      title="Motion"
      intro={
        <>
          Motion explains a change and then gets out of the way. Pick a role for how long and a curve for which direction. Every number here is read from{" "}
          <Code>tokens/motion.tokens.json</Code>.
        </>
      }
      stats={[
        { value: `${ui.length}`, label: "Durations" },
        { value: `${cfg.loops.length}`, label: "Loop speeds" },
        { value: `${easings.length}`, label: "Curves" },
        { value: `${Object.keys(cfg.springs).length}`, label: "Springs" },
      ]}
      nav={[
        ["duration", "Duration"],
        ["easing", "Easing"],
        ["springs", "Springs"],
        ["rules", "Do and don't"],
        ["workflow", "Changing motion"],
      ]}
    >
      <FoundationSection id="duration" title="Duration" intro="The same distance at each duration. Loops are for spinners and pulses only.">
        <MotionPreview rows={ui.map((d) => ({ name: `duration-${d.name} · ${d.ms}ms`, note: d.use, classes: `${DURATION[d.name]} ease-standard` }))} />
        <p className="type-caption text-fg-muted">
          Loops: {durations.filter((d) => cfg.loops.includes(d.name)).map((d) => `${d.name} ${d.ms / 1000}s`).join(", ")}.
        </p>
      </FoundationSection>

      <FoundationSection id="easing" title="Easing" intro="Arriving slows down; leaving speeds up. linear is for loops only.">
        <MotionPreview rows={easings.map((e) => ({ name: `ease-${e.name}`, note: `${e.use} ${e.curve}`, classes: `duration-considered ${EASE[e.name]}` }))} />
        <CheckList
          checks={[
            { rule: `Durations are multiples of ${cfg.stepMs}ms`, detail: durations.map((d) => d.ms).join(", "), passed: onStep, total: durations.length },
            { rule: "No two curves are the same", detail: easings.map((e) => e.name).join(", "), passed: new Set(easings.map((e) => e.curve)).size, total: easings.length },
          ]}
        />
      </FoundationSection>

      <FoundationSection id="springs" title="Springs" intro="For motion/react, exported from lib/motion-tokens.ts.">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Spring</TableHead>
              <TableHead>Visual duration</TableHead>
              <TableHead>Bounce</TableHead>
              <TableHead>Use for</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {Object.entries(cfg.springs).map(([name, s]) => (
              <TableRow key={name}>
                <TableCell className="font-mono text-12">{name}</TableCell>
                <TableCell className="tabular-nums">{s.visualDuration}s</TableCell>
                <TableCell className="tabular-nums">{s.bounce}</TableCell>
                <TableCell>{s.use}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </FoundationSection>

      <FoundationSection id="rules" title="Do and don't" intro="The short version of tokens/README.md.">
        <DoDont
          rules={[
            { good: true, title: "Let the default work", text: <>A plain <Code>transition-colors</Code> already runs at fast with the standard curve.</> },
            { good: false, title: "Don't pick a number", text: <>duration-250 and ease-out are off the system. ESLint flags them.</> },
            { good: true, title: "Leave faster than you arrive", text: <>Exits use <Code>ease-exit</Code> at fast.</> },
            { good: false, title: "Don't animate layout", text: <>Animate transform and opacity; width, height and position make the page reflow.</> },
            { good: true, title: "Respect reduced motion", text: <>A global rule covers CSS. JavaScript animation uses <Code>MotionConfig</Code> or <Code>useReducedMotion</Code>.</> },
            { good: false, title: "Don't loop for decoration", text: <>A loop over 5 seconds needs a way to pause it.</> },
          ]}
        />
      </FoundationSection>

      <FoundationSection id="workflow" title="Changing motion" intro="tokens/motion.tokens.json is the only file to edit.">
        <Workflow
          steps={[
            ["Edit the JSON", `Durations stay multiples of ${cfg.stepMs}ms.`],
            ["Run npm run tokens", "Writes app/motion.css, lib/motion-tokens.ts and the Figma file, then runs the checks. It also runs before dev and build."],
            ["Commit everything", "Commit the JSON with the generated files. CI runs npm run tokens:check on every pull request."],
          ]}
          note={<>Signature showcase animations keep their own tuned values. Full guide: <Code>tokens/README.md</Code>.</>}
        />
      </FoundationSection>
    </FoundationPage>
  );
}
