// Application-wide constants
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
export const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

export const CATEGORIES = [
  { value: 'electronics', label: 'Electronics' },
  { value: 'clothing',    label: 'Clothing' },
  { value: 'stationery',  label: 'Stationery' },
  { value: 'id_card',     label: 'ID Card' },
  { value: 'keys',        label: 'Keys' },
  { value: 'other',       label: 'Other' },
];

export const LOST_STATUSES = [
  { value: 'open',    label: 'Open' },
  { value: 'matched', label: 'Matched' },
  { value: 'closed',  label: 'Closed' },
];

export const FOUND_STATUSES = [
  { value: 'available', label: 'Available' },
  { value: 'claimed',   label: 'Claimed' },
  { value: 'closed',    label: 'Closed' },
];

export const MATCH_STATUSES = [
  { value: 'pending',  label: 'Pending' },
  { value: 'approved', label: 'Approved' },
  { value: 'rejected', label: 'Rejected' },
];

export const DEPARTMENTS = [
  'Computer Engineering',
  'Mechanical Engineering',
  'Civil Engineering',
  'Electrical Engineering',
  'Electronics & Telecommunication',
  'Textile Engineering',
  'Administration',
  'Library',
  'Other',
];
