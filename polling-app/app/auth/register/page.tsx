'use client';

import { RegisterForm } from '@/components/RegisterForm';

export default function RegisterPage() {
  return (
    <div className="container mx-auto max-w-md py-12">
      <h1 className="text-2xl font-bold mb-6 text-center">Create an Account</h1>
      <RegisterForm />
    </div>
  );
}