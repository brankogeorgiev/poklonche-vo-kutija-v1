import { queryOptions } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
export const pickupSettingsOptions = queryOptions({
  queryKey: ['pickup-settings'],
  queryFn: async () => {
    const { data, error } = await supabase.from('shop_settings').select('pickup_address').eq('id', 'shop').single();
    if (error) throw error;
    return data.pickup_address;
  },
  staleTime: 0,
});
