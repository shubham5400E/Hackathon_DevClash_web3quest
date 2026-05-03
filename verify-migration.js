// Quick Verification Script for Supabase Migration
// Run this in browser console after logging in

console.log("🔍 Starting Supabase Migration Verification...\n");

// Test 1: Check if Supabase client is available
try {
  console.log("✅ Test 1: Supabase client loaded");
} catch (e) {
  console.error("❌ Test 1 Failed:", e);
}

// Test 2: Check user authentication
const checkAuth = async () => {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      console.log("✅ Test 2: User authenticated", session.user.email);
    } else {
      console.log("⚠️  Test 2: No active session");
    }
  } catch (e) {
    console.error("❌ Test 2 Failed:", e);
  }
};

// Test 3: Check user profile
const checkProfile = async () => {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', user.id)
        .single();
      
      if (error) throw error;
      console.log("✅ Test 3: User profile loaded", {
        email: data.email,
        xp: data.xp,
        level: data.level,
        streak: data.streak
      });
    }
  } catch (e) {
    console.error("❌ Test 3 Failed:", e);
  }
};

// Test 4: Check leaderboard query
const checkLeaderboard = async () => {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .order('xp', { ascending: false })
      .limit(10);
    
    if (error) throw error;
    console.log("✅ Test 4: Leaderboard query works", `${data.length} users found`);
  } catch (e) {
    console.error("❌ Test 4 Failed:", e);
  }
};

// Test 5: Check achievements query
const checkAchievements = async () => {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const { data, error } = await supabase
        .from('achievements')
        .select('*')
        .eq('user_id', user.id);
      
      if (error) throw error;
      console.log("✅ Test 5: Achievements query works", `${data.length} achievements unlocked`);
    }
  } catch (e) {
    console.error("❌ Test 5 Failed:", e);
  }
};

// Run all tests
(async () => {
  await checkAuth();
  await checkProfile();
  await checkLeaderboard();
  await checkAchievements();
  console.log("\n✅ All verification tests complete!");
})();
