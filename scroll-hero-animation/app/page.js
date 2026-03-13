import HeroSection from '@/components/HeroSection'

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      {/* Extra content for scroll demonstration */}
      <section className="h-screen bg-gray-900 flex items-center justify-center">
        <h2 className="text-4xl text-white font-bold">Scroll to see the animation</h2>
      </section>
    </main>
  )
}
