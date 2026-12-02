// Klien Supabase. Simpan di: src/shared/trophy/supabase.js
//
// Nilai diambil dari file .env di akar proyek:
//   VITE_SUPABASE_URL=https://xxxx.supabase.co
//   VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
//
// Kunci "publishable" memang aman ada di kode situs, karena akses data dijaga
// oleh Row Level Security di database. JANGAN pernah memakai kunci "secret"
// atau "service_role" di sini.
import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const isCloudConfigured = Boolean(url && key);

export const supabase = isCloudConfigured ? createClient(url, key) : null;
