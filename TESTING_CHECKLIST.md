# 🧪 Supabase Migration Testing Checklist

## ✅ Migration Status

### Migrated to Supabase:
1. ✅ Authentication (Login/Signup)
2. ✅ User Profile Management
3. ✅ Achievements System
4. ✅ Dashboard & Leaderboard
5. ✅ Learning System (Lessons & XP)
6. ✅ Daily Bonus Claims

### Still Using Firebase:
- ⏳ Lobby (Game Sessions)
- ⏳ GameSession (Real-time Gameplay)

---

## 📋 Test Scenarios

### 1. Authentication Flow ✅

#### Test 1.1: Sign Up with Email
- [ ] Go to `/login`
- [ ] Click "Don't have an account? Sign Up"
- [ ] Enter email and password
- [ ] Click "Create Account"
- **Expected**: User created in Supabase `users` table with default values
- **Verify**: Check Supabase dashboard for new user record

#### Test 1.2: Sign In with Email
- [ ] Go to `/login`
- [ ] Enter existing email and password
- [ ] Click "Sign In"
- **Expected**: Redirects to dashboard, user data loads
- **Verify**: Dashboard shows correct XP, level, streak

#### Test 1.3: Google OAuth
- [ ] Click "Continue with Google"
- [ ] Complete Google sign-in
- **Expected**: User created/logged in, redirected to dashboard
- **Verify**: User profile created in Supabase

#### Test 1.4: Logout
- [ ] Click logout button in navbar
- **Expected**: Immediately redirects to `/login` (no refresh needed)
- **Verify**: Cannot access protected routes

#### Test 1.5: Persistent Login
- [ ] Log in successfully
- [ ] Refresh the page
- **Expected**: User stays logged in, no flash of login page
- **Verify**: Dashboard loads immediately

---

### 2. Dashboard Features ✅

#### Test 2.1: User Stats Display
- [ ] Navigate to dashboard
- **Expected**: Shows correct:
  - Global Rank
  - Streak (days)
  - Progress (%)
  - Level
- **Verify**: Data matches Supabase `users` table

#### Test 2.2: Leaderboard
- [ ] Check "Top Explorers" section
- **Expected**: Shows top 10 users by XP
- **Verify**: Query: `SELECT * FROM users ORDER BY xp DESC LIMIT 10`

#### Test 2.3: Daily Bonus Claim
- [ ] Check if "Claim +50 XP" button is enabled
- [ ] Click to claim bonus
- **Expected**: 
  - XP increases by 50
  - Button becomes disabled
  - `last_bonus_claim` updated in database
- **Verify**: Check Supabase `users` table for updated XP and timestamp

#### Test 2.4: Daily Bonus Cooldown
- [ ] Try to claim bonus again immediately
- **Expected**: Button shows "Come Back Tomorrow"
- **Verify**: 24-hour cooldown enforced

---

### 3. Learning System ✅

#### Test 3.1: View Curriculum
- [ ] Navigate to `/learn`
- **Expected**: Shows all lesson tracks
- **Verify**: Completed lessons marked with checkmark

#### Test 3.2: Complete a Lesson
- [ ] Start a new lesson
- [ ] Go through Teach → Quiz → Task stages
- [ ] Complete all stages
- **Expected**:
  - +100 XP awarded
  - Lesson marked as completed
  - Level may increase
- **Verify**: Supabase query updates:
  ```sql
  UPDATE users 
  SET completed_lessons = array_append(completed_lessons, 'lesson_id'),
      xp = xp + 100,
      level = FLOOR((xp + 100) / 1000) + 1
  WHERE id = 'user_id'
  ```

#### Test 3.3: Achievement Unlock
- [ ] Complete 3 lessons
- **Expected**: "Web3 Scholar" achievement unlocked
- **Verify**: Check `achievements` table for new record

---

### 4. Achievements Page ✅

#### Test 4.1: View Achievements
- [ ] Navigate to `/achievements`
- **Expected**: Shows all badges (locked/unlocked)
- **Verify**: Unlocked badges have green checkmark

#### Test 4.2: Personal Stats
- [ ] Check stats cards (Level, Total XP, Streak, Matches)
- **Expected**: All stats display correctly
- **Verify**: Data from Supabase `users` and `game_history` tables

#### Test 4.3: Global Leaderboard
- [ ] Check leaderboard on right side
- **Expected**: Shows top 10 users with XP
- **Verify**: Current user highlighted if in top 10

---

### 5. Sidebar Features ✅

#### Test 5.1: Daily Bonus in Sidebar
- [ ] Check sidebar daily bonus section
- [ ] Click "Claim" if available
- **Expected**: XP increases, button disabled
- **Verify**: Same as Dashboard daily bonus test

---

### 6. Profile Page ✅

#### Test 6.1: View Profile
- [ ] Navigate to `/profile`
- **Expected**: Shows user email, XP, level, wallet address
- **Verify**: Data matches Supabase `users` table

#### Test 6.2: Wallet Connection
- [ ] Connect wallet via RainbowKit
- **Expected**: Wallet address saved to profile
- **Verify**: `wallet_address` field updated in Supabase

---

## 🔍 Database Verification Queries

### Check User Data:
```sql
SELECT * FROM users WHERE email = 'test@example.com';
```

### Check Achievements:
```sql
SELECT * FROM achievements WHERE user_id = 'user_uuid';
```

### Check Leaderboard:
```sql
SELECT id, email, xp, level FROM users ORDER BY xp DESC LIMIT 10;
```

### Check Game History Count:
```sql
SELECT COUNT(*) FROM game_history WHERE 'user_uuid' = ANY(user_ids);
```

---

## ⚠️ Known Issues / Edge Cases

### Issue 1: Array Contains Query
- **Problem**: PostgreSQL uses `@>` for array contains, not `array-contains`
- **Solution**: Used `.contains('user_ids', [user.id])` in Supabase client
- **Status**: ✅ Fixed in Achievements.tsx

### Issue 2: Timestamp Handling
- **Problem**: Firebase uses Timestamp objects, Supabase uses ISO strings
- **Solution**: Convert all timestamps to `new Date().toISOString()`
- **Status**: ✅ Fixed in all migrated files

### Issue 3: Auto-increment vs UUID
- **Problem**: Firebase auto-generates IDs, Supabase uses UUIDs
- **Solution**: Use `gen_random_uuid()` as default in Supabase
- **Status**: ✅ Configured in table schema

---

## 🎯 Success Criteria

All tests must pass:
- ✅ No console errors
- ✅ All Supabase queries execute successfully
- ✅ Data persists correctly in database
- ✅ No Firebase imports in migrated files (except Lobby/GameSession)
- ✅ Build completes without errors
- ✅ App runs without crashes

---

## 📝 Test Results

### Test Date: _____________
### Tester: _____________

| Feature | Status | Notes |
|---------|--------|-------|
| Sign Up | ⬜ | |
| Sign In | ⬜ | |
| Logout | ⬜ | |
| Dashboard Stats | ⬜ | |
| Leaderboard | ⬜ | |
| Daily Bonus | ⬜ | |
| Complete Lesson | ⬜ | |
| Achievements | ⬜ | |
| Profile | ⬜ | |

---

## 🐛 Bugs Found

1. _____________
2. _____________
3. _____________
