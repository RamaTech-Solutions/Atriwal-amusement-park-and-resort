"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="rounded-[28px] bg-white p-6 shadow-sm ring-1 ring-ocean/10">
        <h2 className="text-2xl">Sample enquiry received</h2>
        <p className="mt-2 text-sm">
          This preview does not send email. After launch, the park team will reply using the confirmed contact details.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-[28px] bg-white p-6 shadow-sm ring-1 ring-ocean/10">
      <label className="grid gap-1 text-sm">
        Name
        <input required name="name" className="rounded-xl border border-sand px-3 py-2" />
      </label>
      <label className="grid gap-1 text-sm">
        Phone
        <input required name="phone" className="rounded-xl border border-sand px-3 py-2" />
      </label>
      <label className="grid gap-1 text-sm">
        Enquiry type
        <select name="type" className="rounded-xl border border-sand px-3 py-2">
          <option>Register interest</option>
          <option>Stay enquiry</option>
          <option>Groups and events</option>
          <option>General</option>
        </select>
      </label>
      <label className="grid gap-1 text-sm">
        Message
        <textarea required name="message" rows={4} className="rounded-xl border border-sand px-3 py-2" />
      </label>
      <button type="submit" className="rounded-full bg-coral px-5 py-3 text-sm font-semibold text-white">
        Send sample enquiry
      </button>
    </form>
  );
}
