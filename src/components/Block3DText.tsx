interface Block3DTextProps {
  text: string;
  variant?: "eyebrow" | "pillars";
  className?: string;
}

function isBlockChar(char: string) {
  return /[A-Za-z0-9]/.test(char);
}

export function Block3DText({
  text,
  variant = "eyebrow",
  className = "",
}: Block3DTextProps) {
  const chars = text.split("");

  return (
    <span
      className={`block-3d-text block-3d-text--${variant} ${className}`}
      aria-label={text}
    >
      {chars.map((char, index) => {
        if (!isBlockChar(char)) {
          return (
            <span key={`${char}-${index}`} className="block-3d-gap" aria-hidden>
              {char}
            </span>
          );
        }

        return (
          <span key={`${char}-${index}`} className="block-3d-letter" aria-hidden>
            {char}
          </span>
        );
      })}
    </span>
  );
}
