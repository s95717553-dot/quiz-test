'use client';

import { motion } from 'framer-motion';
import { type FormEvent } from 'react';
import { Lock, Mail, Sparkles, User2 } from 'lucide-react';

type AuthGatewayProps = {
  name: string;
  email: string;
  onNameChange: (value: string) => void;
  onEmailChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  formIsValid: boolean;
  nameIsValid: boolean;
  emailIsValid: boolean;
};

export default function AuthGateway({
  name,
  email,
  onNameChange,
  onEmailChange,
  onSubmit,
  formIsValid,
  nameIsValid,
  emailIsValid,
}: AuthGatewayProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="mx-auto mt-12 w-full max-w-2xl rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-slate-950/40 backdrop-blur-2xl"
    >
      <div className="flex items-center justify-between gap-4 sm:gap-6">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-indigo-500/90">Avtorizatsiya</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-50 sm:text-4xl">Qizg‘in testga kirish</h2>
        </div>
        <div className="rounded-3xl bg-slate-900/80 px-4 py-2 text-sm text-slate-300 shadow-inner shadow-slate-950/40">
          <Sparkles className="inline h-4 w-4 text-indigo-500" /> Ultra zamonaviy
        </div>
      </div>

      <form className="mt-10 space-y-6" onSubmit={onSubmit} noValidate>
        <label className="grid gap-3">
          <span className="flex items-center gap-2 text-sm font-medium text-slate-300">
            <User2 className="h-4 w-4 text-indigo-500" /> Ism
          </span>
          <input
            type="text"
            value={name}
            onChange={(event) => onNameChange(event.target.value)}
            placeholder="Masalan, Salohiddin"
            className="w-full rounded-3xl border border-slate-700/80 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none transition focus:border-indigo-500/80 focus:ring-2 focus:ring-indigo-500/20"
          />
          {!nameIsValid && name.length > 0 ? (
            <span className="text-xs text-rose-300">Kamida 2 ta belgidan iborat bo‘lishi kerak.</span>
          ) : null}
        </label>

        <label className="grid gap-3">
          <span className="flex items-center gap-2 text-sm font-medium text-slate-300">
            <Mail className="h-4 w-4 text-indigo-500" /> Email
          </span>
          <input
            type="email"
            value={email}
            onChange={(event) => onEmailChange(event.target.value)}
            placeholder="name@example.com"
            className="w-full rounded-3xl border border-slate-700/80 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none transition focus:border-indigo-500/80 focus:ring-2 focus:ring-indigo-500/20"
          />
          {!emailIsValid && email.length > 0 ? (
            <span className="text-xs text-rose-300">Iltimos haqiqiy email kiriting.</span>
          ) : null}
        </label>

        <button
          type="submit"
          disabled={!formIsValid}
          className="inline-flex w-full items-center justify-center gap-2 rounded-3xl bg-indigo-500 px-6 py-3 text-base font-semibold text-slate-950 transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
        >
          <Lock className="h-4 w-4" /> Kirish
        </button>
      </form>
    </motion.section>
  );
}
