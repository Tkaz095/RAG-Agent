import { createClient } from '@supabase/supabase-js';
import { appConfig } from './env.js';

export const supabaseClient = createClient(appConfig.supabase.url, appConfig.supabase.serviceRoleKey);
