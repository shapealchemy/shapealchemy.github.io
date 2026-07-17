export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 md:px-8">
        <div className="flex flex-col items-center gap-4 md:flex-row md:justify-between md:w-full">
          <p className="font-display text-lg font-semibold">
            Shape<span className="text-gradient-gold"> Alchemy</span>
          </p>
          <nav className="flex items-center gap-6 text-sm text-muted-foreground">
            <a
              href="https://raw.githubusercontent.com/shapealchemy/shapealchemy/refs/heads/main/terms-of-use.md"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              Terms of Use
            </a>
            <a
              href="https://raw.githubusercontent.com/shapealchemy/shapealchemy/refs/heads/main/privacy-policy.md"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              Privacy Policy
            </a>
          </nav>
        </div>
        <p className="text-xs text-muted-foreground text-center">
          © {new Date().getFullYear()} Shape Alchemy. Visualizing the future of real estate.
        </p>
      </div>
    </footer>
  );
}
