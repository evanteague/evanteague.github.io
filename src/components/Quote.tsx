export function Quote({ children }: { children: React.ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-card px-6 py-24 sm:py-32 lg:px-8">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,var(--color-primary),transparent)] opacity-10" />
      <div className="absolute inset-y-0 right-1/2 -z-10 mr-16 w-[200%] origin-bottom-left skew-x-[-30deg] bg-card shadow-xl ring-1 shadow-primary/5 ring-foreground/5 sm:mr-28 lg:mr-0 xl:mr-16 xl:origin-center" />
      <div className="mx-auto max-w-2xl lg:max-w-4xl">
        <figure className="mt-10">
          <blockquote className="text-center text-xl/8 font-semibold text-foreground sm:text-2xl/9">
            <p>{children}</p>
          </blockquote>
        </figure>
      </div>
    </section>
  );
}
