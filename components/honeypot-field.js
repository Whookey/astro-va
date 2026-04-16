export function HoneypotField({ id, name = "bot-field" }) {
  return (
    <div className="form-honeypot" aria-hidden="true">
      <input
        id={id}
        name={name}
        type="text"
        tabIndex={-1}
        autoComplete="off"
        defaultValue=""
      />
    </div>
  );
}
