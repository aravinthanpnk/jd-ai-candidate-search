import { type ClassValue, clsx } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function validateJobDescription(description: string): string | null {
  if (!description || description.trim().length === 0) {
    return 'Job description is required';
  }
  
  if (description.trim().length < 50) {
    return 'Job description should be at least 50 characters long';
  }
  
  if (description.trim().length > 5000) {
    return 'Job description should not exceed 5000 characters';
  }
  
  return null;
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-US').format(num);
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '...';
}
