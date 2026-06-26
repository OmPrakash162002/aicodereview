"use client"
import React from 'react'
import { signIn} from '@/lib/auth-client'
import {useState} from "react"
import { set } from 'better-auth'

 
const GithubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
)

const loginUI = () => {
    const [isLoading, setIsLoading] = useState(false);

    const handleGithubLogin = async () => {
        setIsLoading(true);
        try {
            await signIn.social({
                provider: "github"
            })
        } catch (error) {
            console.error('Error during GitHub login:', error)
            setIsLoading(false);

        } 
    }
  return (
    <div className="min-h-screen bg-black flex">
      {/* Left Section */}
      <div className="flex flex-col justify-between w-1/2 px-16 py-10">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-full bg-[#e8c9a0]" />
          <span className="text-white text-base font-semibold tracking-tight">aicodereview</span>
        </div>
 
        {/* Hero Text */}
        <div className="mb-24">
          <h1 className="text-white text-5xl font-bold leading-tight tracking-tight mb-5">
            Cut Code Review<br />
            Time & Bugs in Half.<br />
            Instantly.
          </h1>
          <p className="text-gray-400 text-sm max-w-xs leading-relaxed">
            Supercharge your team to ship faster with the most advanced AI code reviews.
          </p>
        </div>
      </div>
 
      {/* Divider */}
      <div className="w-px bg-zinc-800 my-0" />
 
      {/* Right Section */}
      <div className="flex flex-col justify-center w-1/2 px-20">
        <div className="w-full max-w-sm mx-auto">
          <h2 className="text-white text-2xl font-bold mb-1">Welcome Back</h2>
          <p className="text-gray-400 text-sm mb-8">Login using the following providers:</p>
 
          {/* GitHub Button */}
          <button
            onClick={handleGithubLogin}
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2.5 bg-white hover:bg-gray-100 text-black text-sm font-semibold py-3 px-4 rounded-md transition-colors duration-150 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <GithubIcon/>
            {isLoading ? 'Signing in…' : 'GitHub'}
          </button>
 
          {/* Links */}
          <div className="mt-6 flex flex-col items-center gap-2 text-sm">
            <p className="text-gray-400">
              New to aicodereview?{' '}
              <a href="/sign-up" className="text-white font-semibold hover:underline">
                Sign Up
              </a>
            </p>
            <a href="/self-hosted" className="text-white font-semibold hover:underline">
              Self-Hosted Services
            </a>
          </div>
 
          {/* Divider */}
          <div className="mt-10 border-t border-zinc-800" />
 
          {/* Footer */}
          <div className="mt-5 flex items-center justify-center gap-2 text-xs text-gray-600">
            <a href="/terms" className="hover:text-gray-400 transition-colors">Terms of Use</a>
            <span>and</span>
            <a href="/privacy" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default loginUI
