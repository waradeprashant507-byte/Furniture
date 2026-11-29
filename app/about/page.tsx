import PageHeader from "@/components/PageHeader";

const stats = [
  { value: "5,000+", label: "Homes furnished" },
  { value: "5 yrs", label: "Frame warranty" },
  { value: "14 days", label: "Easy returns" },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About Nestwood" subtitle="A small furniture studio built around comfort." />
      <section className="wrap grid items-center gap-10 py-14 md:grid-cols-2">
        <img src="/images/room3.jpg" alt="Elegant living room" className="rounded-3xl" />
        <div className="space-y-4 text-lg">
          <p>We started in 2019 with one workshop and a simple rule: if we wouldn't sit on it for a whole film, we don't sell it.</p>
          <p>Every sofa and table is tested by our team and backed by a 5-year frame warranty.</p>
        </div>
      </section>
      <section className="bg-white py-14">
        <div className="wrap grid gap-6 text-center sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl bg-mist p-8">
              <p className="font-display text-4xl font-bold text-teal">{s.value}</p>
              <p className="mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
