export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-center font-mono text-sm">
        <h1 className="text-4xl font-bold text-center mb-8">
          Welcome to <span className="text-blue-600">Cru</span>
        </h1>
        <p className="text-center text-lg mb-4">
          Get started by editing{" "}
          <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
            src/app/page.tsx
          </code>
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <a
            href="https://nextjs.org/docs"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
          <a
            href="https://nextjs.org/learn"
            className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            Learn
          </a>
        </div>
      </div>
    </main>
  );
}
