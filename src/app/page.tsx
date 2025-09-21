import FadeIn from "./components/FadeIn";
import Moon from "./components/Moon";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-bg text-text text-center">
      <FadeIn>
      <h1 className="
  text-6xl font-extrabold bg-clip-text text-transparent drop-shadow-[0_4px_6px_rgba(0,0,0,0.6)] tracking-tight
  bg-gradient-to-r from-gray-900 via-gray-700 to-gray-500
  dark:from-gray-200 dark:via-gray-400 dark:to-gray-600
">
  Beyond Ordinary
</h1>

        <p className="mt-4 text-lg text-text/70 italic">
          Smooth. Exotic. Overengineered.
        </p>
        <Moon />
      </FadeIn>
    </main>
  );
}
