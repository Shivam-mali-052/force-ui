export default function Home() {
  return (
    <main className="flex flex-col h-screen w-full bg-neutral-50">
      {/* Header */}
      <header className="border-b bg-white px-6 py-4">
        <h1 className="text-xl font-semibold text-neutral-900">
          ⚡ ForceUI
        </h1>
        <p className="text-sm text-neutral-600">
          Describe what you want. The interface adapts automatically.
        </p>
      </header>

      {/* Main App Area */}
      <section className="flex-1 overflow-hidden">
        {/* 
          IMPORTANT:
          The Tambo Analytics template already renders:
          - Chat
          - Canvas
          - Generative UI components

          DO NOT add routing, links, or buttons here.
          Let the template handle rendering.
        */}
      </section>
    </main>
  );
}
