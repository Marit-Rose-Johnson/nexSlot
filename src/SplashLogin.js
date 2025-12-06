// SplashLogin.js
import React from 'react';
import { Button } from './ui/Button';
import { Zap } from 'lucide-react';
import { FcGoogle } from 'react-icons/fc';

export const SplashLogin = ({ onLogin }) => {
  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center px-6">
      
      {/* Logo and Heading */}
      <div className="text-center mb-12">
        <div className="flex items-center justify-center mb-4">
          <div className="bg-green-600 p-5 rounded-full shadow-lg">
            <Zap className="w-12 h-12 text-white" />
          </div>
        </div>
        <h1 className="text-4xl text-white mb-2 font-bold">NexSlot</h1>
        <p className="text-gray-400 text-lg">Smart EV Charging Made Simple</p>
      </div>

      {/* Login Buttons */}
      <div className="w-full max-w-sm flex flex-col space-y-4">
        <Button onClick={onLogin} icon={<Zap className="w-5 h-5" />}>
          Login with Phone OTP
        </Button>

        <Button onClick={onLogin} variant="outline" icon={<FcGoogle className="w-5 h-5" />}>
          Login with Google
        </Button>

        <button
          onClick={onLogin}
          className="w-full text-sm text-gray-400 hover:text-gray-200 py-2 transition-colors"
        >
          Station Manager Login
        </button>
      </div>

      {/* Footer */}
      <div className="mt-12 text-center text-gray-500 text-xs">
        <p>
          By continuing, you agree to our{' '}
          <a href="#" className="underline hover:text-white">
            Terms of Service
          </a>{' '}
          and{' '}
          <a href="#" className="underline hover:text-white">
            Privacy Policy
          </a>.
        </p>
      </div>
    </div>
  );
};
