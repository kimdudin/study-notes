import { createClient } from '@supabase/supabase-js'
const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY
// 설정이 없어도 흰 화면 대신 에러 화면이 나오도록 임시값 사용
export const supabase = createClient(url || 'http://localhost:1', key || 'missing')
