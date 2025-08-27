type FooterProps = {
  leftText?: string;
  linkHref?: string;
  linkText?: string;
  rightText?: string;
};

export default function Footer({
  leftText = "Powered by",
  linkHref = "https://sct.com.np/",
  linkText = "Smart Choice Technologies Ltd.",
  rightText = " All Rights Reserved."
}: FooterProps) {
  return (
    <footer className="mt-8 p-1 flex items-center justify-between flex-wrap font-medium text-[var(--text-800)] border-t border-[var(--surface-border)]">
      <div className="mx-auto max-w-7xl px-4 py-3">
        <p className="text-sm text-neutral-600 dark:text-neutral-300">
          {leftText}{" "}
          <a 
            href={linkHref}
            className="font-medium hover:decoration-solid "
            target="_blank"
          >
            <span className="text-primary-blue">{linkText}</span>
          </a>
          {rightText}{" "}
        </p>
      </div>
    </footer>
  );
}
