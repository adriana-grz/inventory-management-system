'use client';
import React, { useState } from 'react';
import { EyeOff, Eye } from 'lucide-react';
import { useRouter } from 'next/navigation';

// Components
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Logo from '@/components/ui/Logo';

const LoginPage = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      router.push('/dashboard'); 
    }, 2000);
  };

  return (
    <div className="flex min-h-screen bg-surface-100 font-sans items-center justify-center p-6">
      <div className="w-full max-w-[400px] bg-background p-10 rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-surface-200/50">
        
        {/* Logo Section */}
        <div className="mb-6">
          <Logo />
        </div>

        {/* Welcome Text */}
        <div className="mb-6">
          <h1 className="text-[29px] font-semibold text-foreground flex items-center gap-2 tracking-tighter">
            Welcome <span className="text-xl">👋</span>
          </h1>
          <p className="text-muted-foreground text-[13px] font-normal">Please login here</p>
        </div>

        <form className="space-y-3.5" onSubmit={handleLogin}>
          <Input 
            label="Email Address"
            type="email"
            placeholder="email@example.com"
            required
            className="border-surface-200 focus:border-primary-blue/30"
          />

          <Input 
            label="Password"
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            required
            rightElement={
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {showPassword ? <Eye size={16} strokeWidth={1.5} /> : <EyeOff size={16} strokeWidth={1.5} />}
              </button>
            }
          />

          <div className="flex items-center justify-between pt-0.5">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                defaultChecked
                className="w-4 h-4 rounded border-surface-200 text-primary-blue accent-primary-blue"
              />
              <span className="text-[12px] text-muted-foreground group-hover:text-foreground transition-colors">Remember Me</span>
            </label>
            <button type="button" className="text-[11px] font-medium text-primary-blue hover:underline">
              Forgot Password?
            </button>
          </div>

          <Button type="submit" isLoading={loading} className="mt-6 w-full py-3 bg-primary-blue hover:bg-primary-blue/90">
            Login
          </Button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;