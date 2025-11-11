import { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      alert('Por favor completa todos los campos.');
      return;
    }
    console.log('Mensaje enviado:', form);
    setSent(true);
    setForm({ name: '', email: '', message: '' });
  }

  return (
    <main className="container mt-4 mb-5">
      <section className="py-5">
        <h1>Contáctanos</h1>
        <p className="lead">¿Tienes dudas o quieres publicar tu auto? Escríbenos.</p>

        {sent && <div className="alert alert-success">Tu mensaje fue enviado. Gracias.</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label className="form-label">Nombre</label>
            <input name="name" className="form-control" value={form.name} onChange={handleChange} />
          </div>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input name="email" type="email" className="form-control" value={form.email} onChange={handleChange} />
          </div>
          <div className="mb-3">
            <label className="form-label">Mensaje</label>
            <textarea name="message" className="form-control" rows="5" value={form.message} onChange={handleChange} />
          </div>
          <button type="submit" className="btn btn-primary">Enviar</button>
        </form>
      </section>
    </main>
  );
}