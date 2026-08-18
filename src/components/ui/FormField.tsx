import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

const fieldBase =
  "w-full border border-navy/18 bg-transparent px-4 py-3.5 text-[14px] text-navy placeholder:text-slate/70 transition-colors duration-200 focus:border-teal";

type LabelProps = {
  label: string;
  htmlFor: string;
  required?: boolean;
};

function FieldLabel({ label, htmlFor, required }: LabelProps) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-[12px] uppercase tracking-[0.08em] text-slate">
      {label}
      {required && <span className="text-teal"> *</span>}
    </label>
  );
}

type TextFieldProps = LabelProps & InputHTMLAttributes<HTMLInputElement> & { error?: string };

export function TextField({ label, htmlFor, required, error, ...rest }: TextFieldProps) {
  return (
    <div>
      <FieldLabel label={label} htmlFor={htmlFor} required={required} />
      <input
        id={htmlFor}
        name={htmlFor}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${htmlFor}-error` : undefined}
        className={`${fieldBase} ${error ? "border-red-500/60" : ""}`}
        {...rest}
      />
      {error && (
        <p id={`${htmlFor}-error`} className="mt-1.5 text-[12px] text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

type TextAreaFieldProps = LabelProps & TextareaHTMLAttributes<HTMLTextAreaElement> & { error?: string };

export function TextAreaField({ label, htmlFor, required, error, ...rest }: TextAreaFieldProps) {
  return (
    <div>
      <FieldLabel label={label} htmlFor={htmlFor} required={required} />
      <textarea
        id={htmlFor}
        name={htmlFor}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${htmlFor}-error` : undefined}
        className={`${fieldBase} resize-none`}
        {...rest}
      />
      {error && (
        <p id={`${htmlFor}-error`} className="mt-1.5 text-[12px] text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

type SelectFieldProps = LabelProps &
  SelectHTMLAttributes<HTMLSelectElement> & { error?: string; options: string[]; placeholder?: string };

export function SelectField({
  label,
  htmlFor,
  required,
  error,
  options,
  placeholder,
  value,
  defaultValue,
  ...rest
}: SelectFieldProps) {
  const isControlled = value !== undefined;

  return (
    <div>
      <FieldLabel label={label} htmlFor={htmlFor} required={required} />
      <select
        id={htmlFor}
        name={htmlFor}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${htmlFor}-error` : undefined}
        className={`${fieldBase} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" fill="none"><path d="M1 1L6 6L11 1" stroke="%23667085" stroke-width="1.3"/></svg>')] bg-[length:12px_8px] bg-[right_1rem_center] bg-no-repeat pr-10 ${
          error ? "border-red-500/60" : ""
        }`}
        {...(isControlled ? { value } : { defaultValue: defaultValue ?? "" })}
        {...rest}
      >
        <option value="" disabled>
          {placeholder ?? "Select"}
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      {error && (
        <p id={`${htmlFor}-error`} className="mt-1.5 text-[12px] text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
