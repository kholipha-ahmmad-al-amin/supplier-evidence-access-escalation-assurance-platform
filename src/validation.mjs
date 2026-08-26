import { inputError } from './errors.mjs';
export const text = (value, name) => { if (typeof value !== 'string' || !value.trim()) throw inputError(`${name} is required`); return value.trim(); };
export const escalationLevel = (value) => { value = text(value, 'escalation level'); if (!['operational', 'management', 'executive'].includes(value)) throw inputError('escalation level is invalid'); return value; };
export const actor = (headers) => ({ id: headers['x-actor-id'], role: headers['x-actor-role'] });
