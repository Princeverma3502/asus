import Hero from "@/components/sections/Hero";

export default function Home() {
  return (
    <div className="flex flex-col gap-10">
      <Hero />

      <div className="container mx-auto px-4 py-10 text-center">
        <h2 className="text-3xl font-bold mb-4">Welcome to Our Sansthan</h2>
        <p className="text-gray-600">More content coming soon...</p>
      </div>
    </div>
  );
}