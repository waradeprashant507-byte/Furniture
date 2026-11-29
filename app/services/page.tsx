import Link from "next/link";
import PageHeader from "@/components/PageHeader";

const services = [
  { title: "Free design advice", text: "Send a photo of your room and get a layout plan." },
  { title: "Custom upholstery", text: "Choose from 40 fabrics and 12 leg finishes." },
  { title: "White-glove delivery", text: "We carry, assemble and remove the packaging." },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Services" subtitle="Help from first measurement to final cushion." />
      <div className="wrap grid gap-6 py-12 md:grid-cols-3">
        {services.map((s, i) => (
          <div key={s.title} className={`rounded-3xl p-8 ${i === 1 ? "bg-teal text-white" : "bg-white ring-1 ring-ink/10"}`}>
            <h2 className="text-xl font-bold">{s.title}</h2>
            <p className="mt-2 opacity-80">{s.text}</p>
            <Link href="/contact" className={`mt-6 ${i === 1 ? "btn bg-white text-teal" : "btn-primary"}`}>Ask about this</Link>
          </div>
        ))}
      </div>
    </>
  );
}
