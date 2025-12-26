import ServiceCard from "@/components/ServiceCard";

export default function Services() {
  const services = [
    { title: "Digital Marketing", desc: "SEO, Ads, Growth Strategy" },
    { title: "Content Creation", desc: "Photo, Video, Editing" },
    { title: "Brand Designing", desc: "Logo, UI/UX, Branding" },
    { title: "Portfolio Building", desc: "Personal Branding, UI Design, Deployment" },
    { title: "Projects & Reports", desc: "Research, Documentation, Presentation" },
    { title: "Social Media Management", desc: "Strategy, Content, Growth" }
  ];

  return (
    <div className="px-8 pt-36 pb-20">
      <h1 className="text-4xl font-bold text-center mb-16">Our Services</h1>
      <div className="grid md:grid-cols-3 gap-10">
        {services.map((s) => <ServiceCard key={s.title} {...s} />)}
      </div>
    </div>
  );
}
