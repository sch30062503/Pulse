import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.https://iiybtpdxremnzkmqhaqv.supabase.co
const supabaseKey = process.env.sb_publishable_GRZ7prP_ZZz6TN2Z6SVYbQ_3sGBsilY

export const supabase = createClient(supabaseUrl, supabaseKey);
