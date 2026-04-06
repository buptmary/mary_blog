export default function Footer() {
  return (
    <footer className="mt-auto border-t border-gray-100 dark:border-gray-800">
      <div className="mx-auto max-w-3xl px-4 py-6 text-center text-xs text-gray-400 dark:text-gray-500">
        Built with{" "}
        <a href="https://nextjs.org" target="_blank" rel="noopener noreferrer" className="hover:text-gray-600 dark:hover:text-gray-300">
          Next.js
        </a>
        {" · "}
        <a href="https://www.typescriptlang.org" target="_blank" rel="noopener noreferrer" className="hover:text-gray-600 dark:hover:text-gray-300">
          TypeScript
        </a>
        {" · "}
        <a href="https://tailwindcss.com" target="_blank" rel="noopener noreferrer" className="hover:text-gray-600 dark:hover:text-gray-300">
          Tailwind CSS
        </a>
      </div>
    </footer>
  );
}
