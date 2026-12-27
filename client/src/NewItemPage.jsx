import { useState } from "react";
import { api } from "./api.js";

export default function NewItemPage() {
  const [form, setForm] = useState({
    title: '',
    level_training: '',
    trend: '',
    format_participation: '',
    start_date: '',
    start_time: '',
    payment_method: ''
  })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  function change(event) {
    const { name, value } = event.target
    setForm(current => ({ ...current, [name]: value }))
    setMessage('')
  }

  async function submit(event) {
    event.preventDefault()

    if (saving) return

    setSaving(true)
    setError('')
    setMessage('')
    
    try {
      const data = await api('/items', {
        method: 'POST',
        body: JSON.stringify(form)
      })

      setForm({
        title: '',
        level_training: '',
        trend: '',
        format_participation: '',
        start_date: '',
        start_time: '',
        payment_method: ''
      })
      setMessage(`${data.message}. Номер: ${data.id}`)
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  if (message) {
    return (
      <section className="card stack">
        <h1>Заявка оформлена</h1>
        <p className="form-message" role="status">{message}</p>
        <button type="button" className="btn" onClick={() => window.location.assign("/account")}>Мои заявки</button>
      </section>
    )
  }

  return (
    <>
      <h1>Новая заявка</h1>
      <form className="card stack" onSubmit={submit} noValidate>
        <label className="field">
          <span>Программа</span>
          <input
            name="title"
            value={form.title}
            onChange={change}
            required
            maxLength={150}
            disabled={saving}
          />
        </label>
        <label className="field">
          <span>Уровень подготовки</span>
          <select
            name="level_training"
            value={form.level_training}
            onChange={change}
            required
            disabled={saving}
          >
            <option value="" disabled hidden>Выберите уровень подготовки</option>
            <option value="Начальный">Начальный</option>
            <option value="Базовый">Базовый</option>
            <option value="Продвинутый">Продвинутый</option>
          </select>
        </label>
        <label className="field">
          <span>Направление</span>
          <select
            name="trend"
            value={form.trend}
            onChange={change}
            required
            disabled={saving}
          >
            <option value="" disabled hidden>Выберите направление</option>
            <option value="Лепка">Лепка</option>
            <option value="Роспись керамики">Роспись керамики</option>
            <option value="Живопись">Живопись</option>
            <option value="Свечеварение">Свечеварение</option>
          </select>
        </label>
        <label className="field">
          <span>Формат участия</span>
          <select
            name="format_participation"
            value={form.format_participation}
            onChange={change}
            required
            disabled={saving}
          >
            <option value="" disabled hidden>Выберите формат участия</option>
            <option value="Индивидуально">Индивидуально</option>
            <option value="В группе">В группе</option>
          </select>
        </label>
        <label className="field">
          <span>Дата начала занятия</span>
          <input
            type="date"
            name="start_date"
            value={form.start_date}
            onChange={change}
            required
            disabled={saving}
          />
        </label>
        <label className="field">
          <span>Время начала занятия</span>
          <input
            type="time"
            name="start_time"
            step={60}
            value={form.start_time}
            onChange={change}
            required
            disabled={saving}
          />
        </label>
        <label className="field">
          <span>Способ оплаты</span>
          <select
            name="payment_method"
            value={form.payment_method}
            onChange={change}
            required
            disabled={saving}
          >
            <option value="" disabled hidden>Выберите способ оплаты</option>
            <option value="При посещении">При посещении</option>
            <option value="Переводом по СБП">Переводом по СБП</option>
          </select>
        </label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="btn" disabled={saving}>
          {saving ? "Сохранение.." : "Отправить"}
        </button>
      </form>
    </>
  )
}