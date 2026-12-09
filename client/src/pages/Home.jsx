import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <main className='flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white'>
      <section className='text-center'>
        <p className='mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300'>
          Welcome to
        </p>
        <h1 className='text-5xl font-bold tracking-tight sm:text-7xl'>
          Task<span className='text-cyan-300'>Flow</span>
        </h1>
        <p className='mx-auto mt-4 max-w-md text-base text-slate-400 sm:text-lg'>
          Your simple space to manage tasks and get things done.
        </p>
        <div className='mt-9 flex flex-col justify-center gap-3 sm:flex-row'>
          <Link
            to='/login'
            className='rounded-lg bg-cyan-400 px-7 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300'
          >
            Login
          </Link>
          <Link
            to='/signup'
            className='rounded-lg border border-slate-600 px-7 py-3 font-semibold text-white transition hover:border-cyan-300 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300'
          >
            Signup
          </Link>
        </div>
      </section>
    </main>
  )
}

export default Home
