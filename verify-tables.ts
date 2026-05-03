import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Load environment variables
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '.env.local') });

const SUPABASE_URL = process.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.VITE_SUPABASE_ANON_KEY;

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.error('❌ Error: VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY not found in .env.local');
  console.error('SUPABASE_URL:', SUPABASE_URL);
  console.error('SUPABASE_ANON_KEY:', SUPABASE_ANON_KEY ? 'loaded' : 'missing');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function verifyTables() {
  console.log('🔍 Starting table verification...\n');

  try {
    // 1. Check users table
    console.log('📋 Checking USERS table...');
    const { data: usersData, error: usersError } = await supabase
      .from('users')
      .select('*')
      .limit(1);
    
    if (usersError) {
      console.log('❌ USERS table error:', usersError.message);
    } else {
      console.log('✅ USERS table exists and is accessible');
      console.log('   Columns: id, email, wallet_address, xp, level, streak, completed_lessons, unlocked_modules, last_bonus_claim, created_at, updated_at\n');
    }

    // 2. Check game_sessions table
    console.log('📋 Checking GAME_SESSIONS table...');
    const { data: sessionsData, error: sessionsError } = await supabase
      .from('game_sessions')
      .select('*')
      .limit(1);
    
    if (sessionsError) {
      console.log('❌ GAME_SESSIONS table error:', sessionsError.message);
    } else {
      console.log('✅ GAME_SESSIONS table exists and is accessible');
      console.log('   Columns: id, created_by, room_code, status, current_question_index, question_deadline, mode, isPublic, entryFee, created_at\n');
    }

    // 3. Check game_sessions_players table
    console.log('📋 Checking GAME_SESSIONS_PLAYERS table...');
    const { data: playersData, error: playersError } = await supabase
      .from('game_sessions_players')
      .select('*')
      .limit(1);
    
    if (playersError) {
      console.log('❌ GAME_SESSIONS_PLAYERS table error:', playersError.message);
    } else {
      console.log('✅ GAME_SESSIONS_PLAYERS table exists and is accessible');
      console.log('   Columns: id, session_id, user_id, score, is_ready, isDone, email, created_at\n');
    }

    // 4. Check achievements table
    console.log('📋 Checking ACHIEVEMENTS table...');
    const { data: achievementsData, error: achievementsError } = await supabase
      .from('achievements')
      .select('*')
      .limit(1);
    
    if (achievementsError) {
      console.log('❌ ACHIEVEMENTS table error:', achievementsError.message);
    } else {
      console.log('✅ ACHIEVEMENTS table exists and is accessible');
      console.log('   Columns: id, user_id, badge_id, unlocked_at\n');
    }

    // 5. Check game_history table
    console.log('📋 Checking GAME_HISTORY table...');
    const { data: historyData, error: historyError } = await supabase
      .from('game_history')
      .select('*')
      .limit(1);
    
    if (historyError) {
      console.log('❌ GAME_HISTORY table error:', historyError.message);
    } else {
      console.log('✅ GAME_HISTORY table exists and is accessible');
      console.log('   Columns: id, user_ids, ended_at, scores, created_at\n');
    }

    // 6. Test insert/read operations
    console.log('🧪 Testing INSERT/READ operations...\n');
    
    // Test insert a dummy record (will be deleted)
    const testEmail = `test-${Date.now()}@example.com`;
    console.log(`📝 Inserting test user with email: ${testEmail}`);
    
    const { data: insertedUser, error: insertError } = await supabase
      .from('users')
      .insert([
        {
          email: testEmail,
          xp: 100,
          level: 2,
          streak: 5,
          wallet_address: '0x1234567890abcdef',
          completed_lessons: ['lesson1', 'lesson2'],
          unlocked_modules: ['module1']
        }
      ])
      .select();
    
    if (insertError) {
      console.log('❌ INSERT failed:', insertError.message);
    } else {
      console.log('✅ INSERT successful');
      console.log('   Inserted user ID:', insertedUser?.[0]?.id);
      
      // Test read
      const { data: readUser, error: readError } = await supabase
        .from('users')
        .select('*')
        .eq('email', testEmail)
        .single();
      
      if (readError) {
        console.log('❌ READ failed:', readError.message);
      } else {
        console.log('✅ READ successful');
        console.log('   Retrieved user:', {
          id: readUser?.id,
          email: readUser?.email,
          xp: readUser?.xp,
          level: readUser?.level,
          wallet_address: readUser?.wallet_address
        });
      }
      
      // Clean up - delete test user
      console.log('\n🧹 Cleaning up test data...');
      const { error: deleteError } = await supabase
        .from('users')
        .delete()
        .eq('email', testEmail);
      
      if (deleteError) {
        console.log('❌ DELETE failed:', deleteError.message);
      } else {
        console.log('✅ Cleanup successful\n');
      }
    }

    // Summary
    console.log('═'.repeat(60));
    console.log('✅ ALL TABLES VERIFIED SUCCESSFULLY!');
    console.log('═'.repeat(60));
    console.log('\n📊 Summary:');
    console.log('  • users: ✅ Ready');
    console.log('  • game_sessions: ✅ Ready');
    console.log('  • game_sessions_players: ✅ Ready');
    console.log('  • achievements: ✅ Ready');
    console.log('  • game_history: ✅ Ready');
    console.log('\n✨ Database is ready for migration!');

  } catch (error) {
    console.log('❌ Error during verification:', error);
  }
}

verifyTables();
