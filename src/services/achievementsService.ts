import { supabase } from './supabase';

export async function unlockAchievement(userId: string, badgeId: string) {
  try {
    // Check if already unlocked
    const { data: existing, error: checkError } = await supabase
      .from('achievements')
      .select('*')
      .eq('user_id', userId)
      .eq('badge_id', badgeId)
      .single();
    
    if (checkError && checkError.code !== 'PGRST116') {
      // PGRST116 means no rows found, which is expected
      console.error('Error checking achievement:', checkError);
      return false;
    }
    
    if (!existing) {
      // Achievement not unlocked yet, insert it
      const { error: insertError } = await supabase
        .from('achievements')
        .insert([
          {
            user_id: userId,
            badge_id: badgeId,
            unlocked_at: new Date().toISOString()
          }
        ]);
      
      if (insertError) {
        console.error('Error unlocking achievement:', insertError);
        return false;
      }
      
      console.log(`Achievement unlocked: ${badgeId}`);
      return true;
    }
    return false;
  } catch (err) {
    console.error('Error unlocking achievement:', err);
    return false;
  }
}
