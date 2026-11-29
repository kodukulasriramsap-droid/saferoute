/**
 * api.js — Centralised API base URL configuration
 *
 * In development (Vite dev server), VITE_API_BASE_URL is not set,
 * so API_BASE is empty string '' and all fetch calls use relative paths
 * that the Vite proxy forwards to localhost:5000.
 *
 * In production (GitHub Pages static build), set the environment variable
 * VITE_API_BASE_URL to your hosted Express backend URL, e.g.:
 *   VITE_API_BASE_URL=https://your-backend.onrender.com
 *
 * If VITE_API_BASE_URL is not set in production, API calls will fail
 * gracefully with an error toast — no crash, no exposed secrets.
 */
export const API_BASE = import.meta.env.VITE_API_BASE_URL || '';
