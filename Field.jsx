export default function Field({ label, error, as = 'input', ...rest }) {
  const C = as
  return (
    <label className="block text-sm">
      <span className="opacity-70">{label}</span>
      <C className="input" aria-invalid={!!error} {...rest} />
      {error && <span role="alert" className="text-[#e07a5f] text-xs">{error}</span>}
    </label>
  )
}
