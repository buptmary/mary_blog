export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-gray-200 dark:border-gray-700">
      <div className="mx-auto max-w-3xl px-4 py-8 text-center">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          © {currentYear} Mary&apos;s Blog · 用{" "}
          <a
            href="https://nextjs.org"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 hover:underline"
          >
            Next.js
          </a>{" "}
          &{" "}
          <a
            href="https://www.typescriptlang.org"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 hover:underline"
          >
            TypeScript
          </a>{" "}
          搭建
        </p>
      </div>
    </footer>
  );
}
