import React from 'react';
import { LucideIcon } from 'lucide-react';

interface ContactFieldProps {
  label: string;
  name: string;
  type: 'text' | 'email' | 'tel' | 'textarea' | 'select';
  icon: LucideIcon;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  placeholder?: string;
  required?: boolean;
  error?: string;
  options?: { value: string; label: string }[];
}

export default function ContactField({
  label,
  name,
  type,
  icon: Icon,
  value,
  onChange,
  placeholder,
  required = false,
  error,
  options,
}: ContactFieldProps) {
  const baseClasses = `
    w-full bg-darker-blue border rounded-lg text-white placeholder-gray-500
    focus:outline-none focus:border-brushed-gold transition-default
    ${error ? 'border-red-500' : 'border-brushed-gold/30'}
  `;

  const iconClasses = "absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-brushed-gold flex-shrink-0 pointer-events-none z-10";

  if (type === 'textarea') {
    return (
      <div className="space-y-2">
        <label htmlFor={name} className="block text-sm font-medium text-gray-300">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
        <div className="relative">
          <Icon className="absolute left-4 top-4 h-5 w-5 text-brushed-gold flex-shrink-0 pointer-events-none z-10" />
          <textarea
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            rows={5}
            className={`${baseClasses} pl-12 pr-4 py-3 resize-none`}
          />
        </div>
        {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
      </div>
    );
  }

  if (type === 'select' && options) {
    return (
      <div className="space-y-2">
        <label htmlFor={name} className="block text-sm font-medium text-gray-300">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
        <div className="relative">
          <Icon className={iconClasses} />
          <select
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            required={required}
            className={`${baseClasses} pl-12 pr-10 py-3 appearance-none cursor-pointer`}
            style={{ 
              backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%23d4af37' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
              backgroundPosition: 'right 0.75rem center',
              backgroundRepeat: 'no-repeat',
              backgroundSize: '1.5em 1.5em',
            }}
          >
            <option value="" disabled>
              {placeholder || 'Select an option...'}
            </option>
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <label htmlFor={name} className="block text-sm font-medium text-gray-300">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        <Icon className={iconClasses} />
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className={`${baseClasses} pl-12 pr-4 py-3`}
        />
      </div>
      {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
    </div>
  );
}
