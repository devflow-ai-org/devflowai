import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black p-8 text-center">
      <h1 className="text-4xl font-bold text-zinc-900 dark:text-white mb-4">
        DevFlowAI
      </h1>
      <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-8">
        The future of AI-powered development workflow.
      </p>
      
      <div className="space-y-4">
        <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full font-medium text-sm">
          Under Construction
        </div>
        <p className="text-zinc-500">
          Something amazing is coming soon. Stay tuned!
        </p>
      </div>
      
      <div className="mt-12">
        <span className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
          Upcoming Features
        </span>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
          <div className="p-4 bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-zinc-200 dark:border-zinc-800">
            AI Code Reviews
          </div>
          <div className="p-4 bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-zinc-200 dark:border-zinc-800">
            Workflow Automation
          </div>
        </div>
      </div>
    </div>
  );
}
