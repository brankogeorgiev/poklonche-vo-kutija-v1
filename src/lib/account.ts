import { queryOptions } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export const myOrdersOptions = (userId: string) => queryOptions({
  queryKey: ['my-orders', userId],
  queryFn: async () => {
    const { data, error } = await supabase.from('orders').select('*').eq('user_id', userId).order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },
});
