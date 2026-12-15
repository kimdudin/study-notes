function Field({ label, error, children }) {
  return (
    <label className="field">
      {label}
      {children}
      {error && <span className="error">{error}</span>}
    </label>
  )
}
export const Input = ({ label, error, ...props }) => (
  <Field label={label} error={error}><input {...props} /></Field>
)
export const Textarea = ({ label, error, ...props }) => (
  <Field label={label} error={error}><textarea rows="8" {...props} /></Field>
)
export const Select = ({ label, error, options, ...props }) => (
  <Field label={label} error={error}>
    <select {...props}>{options.map((o) => <option key={o}>{o}</option>)}</select>
  </Field>
)
