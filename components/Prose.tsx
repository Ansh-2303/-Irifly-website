// Long-form text for the policy pages.
export function Prose({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-[68ch] text-lg [&_a]:text-blue [&_a]:underline [&_a]:underline-offset-2 [&_h2]:mt-14 [&_h2]:text-2xl [&_li]:mt-2 [&_p]:mt-5 [&_ul]:mt-5 [&_ul]:list-disc [&_ul]:pl-6">
      {children}
    </div>
  );
}
