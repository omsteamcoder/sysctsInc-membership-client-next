import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const getImageUrl = (path?: string): string => {
  if (!path) return '/images/default-tour.jpg';
  
  // If path is already a full URL, return as is
  if (path.startsWith('http')) return path;
  
  // If path starts with /, remove it
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  
  return `${process.env.NEXT_PUBLIC_IMG_URL || 'http://localhost:3000'}/${cleanPath}`;
};