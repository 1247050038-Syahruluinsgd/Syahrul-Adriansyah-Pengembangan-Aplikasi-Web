import { useState } from 'react';
import { useNotes } from '../context/NotesContext.jsx';

const INITIAL = { name: '', rating: '', message: '' };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Nama wajib diisi.';
  else if (values.name.trim().length < 3) errors.name = 'Nama minimal 3 karakter.';

  if (!values.rating) errors.rating = 'Pilih penilaian Anda.';

  if (!values.message.trim()) errors.message = 'Catatan wajib diisi.';
  else if (values.message.trim().length < 10) errors.message = 'Catatan minimal 10 karakter.';
  else if (values.message.length > 300) errors.message = 'Catatan maksimal 300 karakter.';
  return errors;
}

// FORM STATE: seluruh input adalah controlled component.
export default function NoteForm({ product }) {
  const { addNote } = useNotes();
  const [values, setValues] = useState(INITIAL);
  const [touched, setTouched] = useState({});
  const [success, setSuccess] = useState(false);

  const errors = validate(values);
  const showError = (field) => touched[field] && errors[field];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setSuccess(false);
  };

  const handleBlur = (e) => setTouched((prev) => ({ ...prev, [e.target.name]: true }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ name: true, rating: true, message: true });
    if (Object.keys(errors).length > 0) return;

    addNote({
      productId: product.id,
      productTitle: product.title,
      name: values.name.trim(),
      rating: Number(values.rating),
      message: values.message.trim(),
    });
    setValues(INITIAL);
    setTouched({});
    setSuccess(true);
  };

  return (
    <form className="note-form" onSubmit={handleSubmit} noValidate>
      <h3>Tambah catatan pribadi</h3>

      <label className="field">
        <span>Nama</span>
        <input name="name" value={values.name} onChange={handleChange} onBlur={handleBlur} placeholder="Nama Anda" />
        {showError('name') && <small className="error-text">{errors.name}</small>}
      </label>

      <label className="field">
        <span>Penilaian</span>
        <select name="rating" value={values.rating} onChange={handleChange} onBlur={handleBlur}>
          <option value="">— Pilih —</option>
          {[5, 4, 3, 2, 1].map((n) => (
            <option key={n} value={n}>{'★'.repeat(n)} ({n})</option>
          ))}
        </select>
        {showError('rating') && <small className="error-text">{errors.rating}</small>}
      </label>

      <label className="field">
        <span>Catatan</span>
        <textarea
          name="message"
          rows="4"
          value={values.message}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Tulis pendapat atau pengingat tentang produk ini…"
        />
        <small className="hint">{values.message.length}/300 karakter</small>
        {showError('message') && <small className="error-text">{errors.message}</small>}
      </label>

      <button type="submit" className="btn">Simpan catatan</button>
      {success && <p className="success-text">Catatan berhasil disimpan ✔</p>}
    </form>
  );
}
