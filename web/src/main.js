import '../../design/tokens.css';
import '../../design/dba.css';
import './app.css';
import { inject } from '@vercel/analytics';
import { boot } from './app.js';

boot(document.getElementById('app'));

// Vercel Web Analytics. Only Vercel serves its script, so other builds leave it out (vite.config.js).
if (__ON_VERCEL__) inject();
