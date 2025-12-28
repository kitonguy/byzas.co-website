import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface ContactFieldProps {
  label: string;
  name: string;
  type?: 'text' | 'email' | 'tel' | 'textarea' | 'select';
  icon?: LucideIcon;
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
  type = 'text',
  icon: Icon,
  value,
  onChange,
  placeholder,
  required = false,
  error,
  options,
}: ContactFieldProps) {
  const baseInputClasses = `
    w-full px-4 py-3 bg-midnight-blue border rounded-lg
    text-white placeholder-gray-500
    focus:outline-none focus:ring-2 focus:ring-brushed-gold focus:border-transparent
    transition-all duration-200
    ${error ? 'border-red-500' : 'border-gray-700 hover:border-gray-600'}
  `;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-2"
    >
      <label htmlFor={name} className="block text-sm font-medium text-gray-300">
        {label}
        {required && <span className="text-brushed-gold ml-1">*</span>}
      </label>

      <div className="relative">
        {Icon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
            <Icon className="h-5 w-5" />
          </div>
        )}

        {type === 'textarea' ? (
          <textarea
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            rows={5}
            className={`${baseInputClasses} ${Icon ? 'pl-11' : ''} resize-none`}
          />
        ) : type === 'select' && options ? (
          <select
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            required={required}
            className={`${baseInputClasses} ${Icon ? 'pl-11' : ''} cursor-pointer`}
          >
            <option value="">Select a service...</option>
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        ) : (
          <input
            id={name}
            name={name}
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            className={`${baseInputClasses} ${Icon ? 'pl-11' : ''}`}
          />
        )}
      </div>

      {error && (
        <motion.p
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="text-sm text-red-500 mt-1"
        >
          {error}
        </motion.p>
      )}
    </motion.div>
  );
}
