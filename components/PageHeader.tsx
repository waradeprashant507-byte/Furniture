type Props = { title: string; subtitle: string };

export default function PageHeader({ title, subtitle }: Props) {
  return (
    <section className="bg-teal text-white">
      <div className="wrap py-14">
        <h1 className="text-4xl font-bold md:text-5xl">{title}</h1>
        <p className="mt-3 max-w-xl text-white/80">{subtitle}</p>
      </div>
    </section>
  );
}
