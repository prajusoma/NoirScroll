import FadeIn from "./components/FadeIn";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-bg text-text">
      <FadeIn>
        <h1 className="text-6xl font-bold">Parallax Site</h1>
        <p className="mt-4 text-xl">Smooth. Exotic. Overengineered.</p>
      </FadeIn>
    </main>
  );
}
