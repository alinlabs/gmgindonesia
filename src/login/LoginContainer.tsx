import React, { useState } from 'react';
import { User } from '../types';
import { motion } from 'motion/react';
import { LoginForm } from './LoginForm';

interface LoginContainerProps {
  onLogin: (user: User) => void;
}

export function LoginContainer({ onLogin }: LoginContainerProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleLoginSubmit = (email: string, _password: string) => {
    setIsLoading(true);
    /* Simulate API call */
    setTimeout(() => {
      onLogin({
        id: '1',
        name: 'Admin User',
        email: email || 'admin@company.com',
        role: 'Super Administrator',
        avatarUrl: 'https://i.pravatar.cc/150?u=admin'
      });
      setIsLoading(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen flex bg-white font-sans text-slate-700">
      {/* Left side - Form */}
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center p-8 sm:p-12 lg:p-24 relative overflow-hidden">
        {/* Subtle background decorative blob */}
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-indigo-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-emerald-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full max-w-md relative z-10"
        >
          <div className="mb-12">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-600 mb-6 text-white font-bold text-2xl tracking-tighter shadow-sm">
              G
            </div>
            <h1 className="text-4xl font-bold text-slate-700 tracking-tight mb-2">Selamat Datang</h1>
            <p className="text-slate-500">Masuk ke GMG Apps untuk mengelola perusahaan Anda.</p>
          </div>

          <LoginForm onSubmit={handleLoginSubmit} isLoading={isLoading} />

          <div className="mt-8 text-center sm:text-left">
            <p className="text-xs text-slate-400">
              &copy; {new Date().getFullYear()} Global Management Gateway. Internal use only.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Right side - Branding/Visual */}
      <div className="hidden lg:flex w-1/2 bg-indigo-600 relative overflow-hidden items-center justify-center">
        <video
          src="https://cdn.pixabay.com/video/2024/03/15/204306-923909642_tiny.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Soft blue overlay with the custom corporate color #4F39F6 */}
        <div className="absolute inset-0 bg-[#4F39F6]/35 mix-blend-multiply pointer-events-none z-10" />
        <div className="absolute inset-0 bg-gradient-to-tr from-[#4F39F6]/40 via-transparent to-transparent pointer-events-none z-10" />
      </div>
    </div>
  );
}
