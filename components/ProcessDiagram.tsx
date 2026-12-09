import { processSteps } from "@/lib/content";

// "How a project runs" drawn as one line from the first call to after launch.
// The line is grey up to launch, then turns the logo's teal and runs on past the last step
// to the edge of the page: the work keeps going after launch day.
// Desktop: horizontal. Phones: vertical. The list stays a plain <ol> for screen readers.
export function ProcessDiagram() {
  const launch = processSteps.length - 2; // index of "Launch."
  return (
    <ol className="process relative grid gap-y-10 pl-10 lg:grid-cols-6 lg:gap-x-6 lg:pl-0 lg:pt-14">
      {/* the line: grey to launch, teal after it */}
      <span aria-hidden="true" className="process-line process-line--before" />
      <span aria-hidden="true" className="process-line process-line--after" />

      {processSteps.map((s, i) => {
        const after = i > launch;
        const isLaunch = i === launch;
        return (
          <li key={s.name} className={`process-step relative ${i >= launch ? "process-step--teal" : ""}`}>
            <span
              aria-hidden="true"
              className={`process-node ${isLaunch ? "process-node--launch" : ""} ${after ? "process-node--after" : ""}`}
            />
            <span className="tabular font-display text-slate" aria-hidden="true">
              0{i + 1}
            </span>
            <h3 className="mt-2 text-xl">{s.name}</h3>
            <p className="mt-2 text-[0.9375rem] leading-relaxed">{s.body}</p>
          </li>
        );
      })}
    </ol>
  );
}
