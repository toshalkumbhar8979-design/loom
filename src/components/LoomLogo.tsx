export function LoomLogo() {
  return (
    <span className="loomcode-logo" aria-label="loomcode">
      {"loomcode".split("").map((letter, index) => (
        <span className="lc-letter" key={`${letter}-${index}`}>
          {letter}
        </span>
      ))}
    </span>
  );
}
