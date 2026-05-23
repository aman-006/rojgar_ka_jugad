import MockTestEngine from "@/components/MockTestEngine";

export default function TestDemo() {
  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Mock Test Experience</h2>
        <MockTestEngine />
      </div>
    </div>
  );
}
