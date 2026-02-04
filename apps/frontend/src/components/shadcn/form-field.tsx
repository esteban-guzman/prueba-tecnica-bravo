'use client';

import React from 'react';
import { Input } from './input';
import { Select } from './select';
import { cn } from '@/common/utils';

export interface FormFieldProps {
  label: string;
  name: string;
  error?: string;
  required?: boolean;
  className?: string;
}

export interface FormInputFieldProps extends FormFieldProps {
  type?: 'text' | 'email' | 'tel' | 'number';
  placeholder?: string;
  register: Function;
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
}

export interface FormSelectFieldProps extends FormFieldProps {
  register: Function;
  options: Array<{ value: string; label: string }>;
  selectProps?: React.SelectHTMLAttributes<HTMLSelectElement>;
}

export const FormInputField = ({
  label,
  name,
  error,
  required,
  className,
  type = 'text',
  placeholder,
  register,
  inputProps,
}: FormInputFieldProps) => {
  const registerOptions = type === 'number' ? { valueAsNumber: true } : {};

  return (
    <div className={cn('space-y-1', className)}>
      <label htmlFor={name} className="label">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <Input
        id={name}
        type={type}
        placeholder={placeholder}
        {...register(name, registerOptions)}
        {...inputProps}
        className={cn(error && 'border-red-500 focus:ring-red-500', inputProps?.className)}
      />
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

export const FormSelectField = ({
  label,
  name,
  error,
  required,
  className,
  register,
  options,
  selectProps,
}: FormSelectFieldProps) => {
  return (
    <div className={cn('space-y-1', className)}>
      <label htmlFor={name} className="label">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <Select
        id={name}
        {...register(name)}
        {...selectProps}
        className={cn(error && 'border-red-500 focus:ring-red-500', selectProps?.className)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Select>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};
