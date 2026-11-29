"use client";

import {Suspense, useEffect, useState} from "react";
import Link from "next/link";
import {useRouter, useSearchParams} from "next/navigation";
import Navbar from "../components/Navbar";
import AuthField from "../components/Auth/AuthField";
import {ApiError, login} from "@/lib/api";
import {safeRedirect} from "@/lib/redirect";
import {useAuthStore} from "@/store/useAuthStore";

type Fields = {
  email: string;
  password: string;
};

type FieldErrors = Partial<Record<keyof Fields, string>>;

const validate = (f: Fields): FieldErrors => {
  const errors: FieldErrors = {};
  if (!f.email.trim()) errors.email = "Emailingizni kiriting";
  if (!f.password) errors.password = "Parolingizni kiriting";
  return errors;
};

const LoginForm = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next");
  const redirectTo = safeRedirect(next);
  const {user, hydrated, setAuth} = useAuthStore();

  const [fields, setFields] = useState<Fields>({email: "", password: ""});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Already logged in: go where the user was heading.
  useEffect(() => {
    if (hydrated && user) router.replace(redirectTo);
  }, [hydrated, user, router, redirectTo]);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {name, value} = e.target;
    setFields((prev) => ({...prev, [name]: value}));
    setErrors((prev) => ({...prev, [name]: undefined}));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const validationErrors = validate(fields);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      const {token, user} = await login({
        email: fields.email.trim(),
        password: fields.password,
      });
      setAuth(token, user);
      router.push(redirectTo);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        setFormError("Email yoki parol noto'g'ri");
      } else {
        setFormError(err instanceof Error ? err.message : "Xatolik yuz berdi");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const signupHref = next ? `/signup?next=${encodeURIComponent(next)}` : "/signup";

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className='w-full max-w-md rounded-xl border border-[#2A2A2A] bg-[#141414] p-8 flex flex-col gap-4'>
      <div className='mb-2'>
        <h1 className='text-3xl font-bold'>Kirish</h1>
        <p className='mt-1 text-sm text-[#888888]'>
          Hisobingizga kiring va masalalar yechishda davom eting.
        </p>
      </div>

      <AuthField
        label='Email'
        name='email'
        type='email'
        autoComplete='email'
        placeholder='you@example.com'
        value={fields.email}
        onChange={onChange}
        error={errors.email}
      />
      <AuthField
        label='Parol'
        name='password'
        type='password'
        autoComplete='current-password'
        value={fields.password}
        onChange={onChange}
        error={errors.password}
      />

      {formError && (
        <p className='rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-400'>
          {formError}
        </p>
      )}

      <button
        type='submit'
        disabled={submitting}
        className='mt-2 h-10 rounded-lg bg-gray-100 font-semibold text-black cursor-pointer hover:opacity-80 disabled:opacity-50 disabled:cursor-not-allowed'>
        {submitting ? "Kirilmoqda..." : "Kirish"}
      </button>

      <p className='text-center text-sm text-[#888888]'>
        Hisobingiz yo&apos;qmi?{" "}
        <Link
          href={signupHref}
          className='text-white hover:underline'>
          Ro&apos;yxatdan o&apos;tish
        </Link>
      </p>
    </form>
  );
};

const LoginPage = () => {
  return (
    <div className='min-h-screen bg-[#0A0A0A] text-white'>
      <Navbar />
      <div className='flex justify-center px-6 pt-32 pb-16'>
        {/* useSearchParams needs a Suspense boundary in the App Router */}
        <Suspense>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
};

export default LoginPage;
