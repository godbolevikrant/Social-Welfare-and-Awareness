
import { useState } from 'react';

export function Form({ button, onSend, children }) {
  const [msg, setMsg] = useState({ text: '', ok: true });
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();

    const form = e.currentTarget;

    setBusy(true);
    setMsg({ text: '', ok: true });

    try {
      const formData = new FormData(form);
      const data = {};

      for (const [key, value] of formData.entries()) {
        if (value instanceof File) {
          if (value.size > 0) {
            data[key] = value;
          }
        } else {
          data[key] = value;
        }
      }

      await onSend(data);

      form.reset();
      setMsg({
        text: 'Submitted successfully!',
        ok: true,
      });

    } catch (err) {
      setMsg({
        text: err.message || 'Something went wrong. Please try again.',
        ok: false,
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} encType="multipart/form-data">
      {children}

      <button
        type="submit"
        className="btn btn-success btn-lg w-100 rounded-3 fw-semibold mt-2"
        disabled={busy}
      >
        {busy ? (
          <>
            <span className="spinner-border spinner-border-sm me-2"></span>
            Please wait...
          </>
        ) : (
          <>
            <i className="bi bi-send-fill me-2"></i>
            {button}
          </>
        )}
      </button>

      {msg.text && (
        <div
          role="status"
          className={`alert ${
            msg.ok ? 'alert-success' : 'alert-danger'
          } mt-3 mb-0 rounded-3`}
        >
          {msg.text}
        </div>
      )}
    </form>
  );
}

export const Field = ({
  name,
  label,
  as: Tag = 'input',
  max = 100,
  rows,
  ...rest
}) => (
  <div className="mb-4">
    <label htmlFor={name} className="form-label fw-semibold">
      {label} <span className="text-danger">*</span>
    </label>

    <Tag
      id={name}
      name={name}
      className="form-control rounded-3"
      required
      maxLength={max}
      rows={rows}
      {...rest}
    />
  </div>
);
