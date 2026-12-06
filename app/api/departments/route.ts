import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { getCurrentUser, jsonError } from '@/lib/http';

export const dynamic='force-dynamic';

export async function GET(){
  const supabase=await createClient();
  const auth=await getCurrentUser(supabase);
  if(!auth) return jsonError('Unauthorized',401);
  const {data,error}=await supabase.from('departments').select('id,name,code').order('name').limit(500);
  if(error) return jsonError('Unable to load departments.',500);
  return NextResponse.json({departments:data??[]},{headers:{'Cache-Control':'no-store'}});
}
