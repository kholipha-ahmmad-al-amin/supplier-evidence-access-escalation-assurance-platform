import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'; import { dirname } from 'node:path';
export class AtomicStore { constructor(path) { this.path = path; } read() { try { const d = JSON.parse(readFileSync(this.path, 'utf8')); return { escalations: Array.isArray(d.escalations) ? d.escalations : [] }; } catch (e) { if (e.code === 'ENOENT') return { escalations: [] }; throw e; } } write(d) { mkdirSync(dirname(this.path), { recursive: true }); const temp = `${this.path}.tmp`; writeFileSync(temp, JSON.stringify(d, null, 2)); renameSync(temp, this.path); } }

