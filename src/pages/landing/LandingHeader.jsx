import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Wrench, Menu, X, User, PhoneCall, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Dropdown } from '@heroui/react';
import Logo from '../logo/logo';



export default function LandingHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { token, user } = useAuth();
  
 
  const navLinks = [
    { name: 'Inicio', path: '/' },
    { name: 'Nosotros', path: '/about' },
    { name: 'Servicios', path: '/services' },
    { name: 'Seguimiento', path: '/tracking' },
    { name: 'Contacto', path: '/contact' },
   ];

  return (
    <header className="fixed h-24 top-0 py-1 z-50 w-full dark:bg-transparent transition-all ${
        sticky
          ? 'shadow-lg bg-white dark:shadow-dark-md dark:bg-darklight!'
          : 'shadow-none'
      }">
        
     <div className="container mx-auto max-w-6xl flex items-center justify-between p-6">
        
         {/* Brand Logo */}
         <Link 
         to="/" className="flex items-center gap-3 group">
             <Logo />
           <div>
             <span className="font-black text-xl tracking-wide block" style={{ color: ' #0f172ad6' }}>
               WORKREPAIR
             </span>
          </div>
         </Link>

       {/* Desktop Navigation Links */}
         <nav className="hidden lg:flex grow items-center justify-center gap-6">
           {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className={({ isActive }) => `
                text-xs font-bold tracking-wider transition-all duration-200 py-1 
                ${isActive 
                  ? 'text-blue-600' 
                  : 'text-black border-transparent hover:text-blue-600 hover:border-slate-400'}
              `}
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* CTA / System Login Button */}
        <div className="hidden md:flex items-center gap-4">
          <button
            aria-label='Toggle theme'
            className='flex h-8 w-8 items-center justify-center text-body-color duration-300 dark:text-white'>
            <a
            href="tel:+593992535958"
            className="flex items-center gap-2 text-xs font-semibold text-slate-300 hover:opacity-80 px-3.5 py-2 rounded-xl transition-colors bg-emerald-600"
          >
            <PhoneCall className="w-4 h-4 text-white" />
          </a>
            
          </button>
          

          {/* Token */}
          
        </div>

        
        {/* Mobile Menu Button */}
       
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="block lg:hidden p-2 rounded-lg"
        >
          <span className='block w-6 h-0.5 bg-black dark:bg-white'></span>
          <span className='block w-6 h-0.5 bg-black dark:bg-white mt-1.5'></span>
          <span className='block w-6 h-0.5 bg-black dark:bg-white mt-1.5'></span>
         
        </button>
        
      </div>

      {/* Mobile Drawer */}
    
      {mobileMenuOpen && (
        
        <div className="lg:hidden fixed top-0 right-0 h-full w-full bg-white dark:bg-darkmode shadow-lg transform max-w-xs ${
          navbarOpen ? 'translate-x-0' : 'translate-x-full'
        } z-50" >
          <div className='flex items-center justify-between p-4'>
          <h2 className='text-lg font-bold text-black dark:text-white'>
            Menu
          </h2>
          <button
            onClick={() => setMobileMenuOpen(false)}
            aria-label='Close mobile menu'>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              width='24'
              height='24'
              viewBox='0 0 24 24'
              className='text-black dark:text-white'>
              <path
                fill='none'
                stroke='currentColor'
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth='2'
                d='M6 18L18 6M6 6l12 12'
              />
            </svg>
          </button>
        </div>
        <div className='flex flex-col p-4'>
         
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) => `
                p-4 items-start items-center justify-center text-sm rounded-lg transition-all duration-200
                ${isActive ? 'bg-blue-600 text-white' : 'text-black hover:bg-slate-800'}
              `}
            >
              {link.name}
            </NavLink>
          ))}
         

        </div>
        
          
           <div className='flex flex-col p-4 w-full'>
            {token ? (
              <Link
                to="/orders"
                onClick={() => setMobileMenuOpen(false)}
                className="bg-blue-600 border border-primary text-primary px-4 py-2 rounded-lg hover:bg-blue-700 hover:text-white"
              >
                Ir al Taller / Órdenes
              </Link>
            ) : (
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="bg-blue-600 border border-primary text-primary px-4 py-2 rounded-lg hover:bg-blue-700 hover:text-white"
              >
                Acceso Sistema
              </Link>
            )}
          </div>
        </div>
        
      )}
    </header>
    
  );
}

 
