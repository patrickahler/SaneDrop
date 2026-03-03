-- ============================================
-- SaneDrop Initial Schema
-- No segments — per-user generation
-- ============================================

-- ============================================
-- PROFILES (extends Supabase Auth)
-- ============================================
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  first_name TEXT NOT NULL DEFAULT '',
  timezone TEXT NOT NULL DEFAULT 'America/New_York',
  delivery_time TEXT NOT NULL DEFAULT 'morning',
  frequency TEXT NOT NULL DEFAULT 'daily',
  reading_length TEXT NOT NULL DEFAULT '3min',
  overall_tone TEXT NOT NULL DEFAULT 'direct',
  motivation_style TEXT NOT NULL DEFAULT 'tough_love',
  political_leaning TEXT DEFAULT 'none',
  referral_code TEXT UNIQUE,
  referred_by UUID REFERENCES profiles(id),
  streak_count INTEGER NOT NULL DEFAULT 0,
  longest_streak INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'onboarding',
  plan TEXT NOT NULL DEFAULT 'free',
  onboarding_step INTEGER DEFAULT 1,
  onboarding_completed_at TIMESTAMPTZ,
  vacation_mode BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_profiles_status_delivery ON profiles(status, delivery_time, timezone)
  WHERE status = 'active' AND vacation_mode = false;
CREATE INDEX idx_profiles_referral_code ON profiles(referral_code) WHERE referral_code IS NOT NULL;

-- ============================================
-- LIFE ROLES
-- ============================================
CREATE TABLE user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  role_type TEXT NOT NULL,
  active BOOLEAN NOT NULL DEFAULT true,
  display_order INTEGER NOT NULL DEFAULT 0,
  config JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, role_type)
);

-- ============================================
-- BUSINESSES
-- ============================================
CREATE TABLE user_businesses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  business_name TEXT NOT NULL,
  user_role_title TEXT,
  industry TEXT NOT NULL,
  business_type TEXT NOT NULL,
  stage TEXT NOT NULL,
  challenges TEXT[] NOT NULL DEFAULT '{}',
  description TEXT,
  content_angle TEXT DEFAULT 'tactical',
  coaching_tone TEXT DEFAULT 'coach_hard',
  active BOOLEAN NOT NULL DEFAULT true,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- NEWS PREFERENCES
-- ============================================
CREATE TABLE user_news_prefs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  category TEXT NOT NULL,
  active BOOLEAN NOT NULL DEFAULT true,
  priority INTEGER NOT NULL DEFAULT 0,
  sub_config JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, category)
);

-- ============================================
-- USER CONTENT SOURCES
-- ============================================
CREATE TABLE user_sources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  source_type TEXT NOT NULL,
  source_identifier TEXT NOT NULL,
  active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- NEWSLETTERS (daily editions)
-- ============================================
CREATE TABLE newsletters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  edition_date DATE NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft',
  subject_line TEXT,
  subject_line_b TEXT,
  day_tagline TEXT,
  send_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  scheduled_at TIMESTAMPTZ,
  sent_at TIMESTAMPTZ,
  UNIQUE(edition_date)
);

-- ============================================
-- NEWSLETTER SECTIONS
-- ============================================
CREATE TABLE newsletter_sections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  newsletter_id UUID NOT NULL REFERENCES newsletters(id) ON DELETE CASCADE,
  section_category TEXT NOT NULL,
  section_type TEXT NOT NULL,
  section_label TEXT,
  section_emoji TEXT,
  content_json JSONB NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0,
  ai_generated BOOLEAN NOT NULL DEFAULT true,
  ai_model TEXT,
  ai_confidence FLOAT,
  approved BOOLEAN NOT NULL DEFAULT false,
  approved_by UUID REFERENCES profiles(id),
  approved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- EMAIL EVENTS
-- ============================================
CREATE TABLE email_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id),
  newsletter_id UUID REFERENCES newsletters(id),
  event_type TEXT NOT NULL,
  section_id UUID REFERENCES newsletter_sections(id),
  link_url TEXT,
  resend_event_id TEXT,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_email_events_user ON email_events(user_id, created_at DESC);
CREATE INDEX idx_email_events_newsletter ON email_events(newsletter_id, event_type);
CREATE INDEX idx_email_events_dedup ON email_events(user_id, newsletter_id, event_type);

-- ============================================
-- POLL RESPONSES
-- ============================================
CREATE TABLE poll_responses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id),
  newsletter_id UUID NOT NULL REFERENCES newsletters(id),
  question TEXT NOT NULL,
  response TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, newsletter_id)
);

-- ============================================
-- REFERRALS
-- ============================================
CREATE TABLE referrals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  referrer_id UUID NOT NULL REFERENCES profiles(id),
  referred_id UUID NOT NULL REFERENCES profiles(id),
  status TEXT NOT NULL DEFAULT 'pending',
  reward_tier_reached INTEGER,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  confirmed_at TIMESTAMPTZ,
  UNIQUE(referred_id)
);

-- ============================================
-- BOOKMARKS
-- ============================================
CREATE TABLE bookmarks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  newsletter_id UUID NOT NULL REFERENCES newsletters(id),
  section_id UUID REFERENCES newsletter_sections(id),
  tags TEXT[] DEFAULT '{}',
  note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- FEEDBACK
-- ============================================
CREATE TABLE feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id),
  newsletter_id UUID REFERENCES newsletters(id),
  section_id UUID REFERENCES newsletter_sections(id),
  rating TEXT,
  more_or_less TEXT,
  comment TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- CONTENT SOURCES (admin-managed)
-- ============================================
CREATE TABLE content_sources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  source_type TEXT NOT NULL,
  source_url TEXT,
  source_config JSONB DEFAULT '{}',
  topic_tags TEXT[] NOT NULL DEFAULT '{}',
  quality_score FLOAT NOT NULL DEFAULT 0.5,
  active BOOLEAN NOT NULL DEFAULT true,
  last_fetched_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================
-- CURATED CONTENT
-- ============================================
CREATE TABLE curated_content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_id UUID REFERENCES content_sources(id),
  title TEXT,
  summary TEXT,
  full_text TEXT,
  original_url TEXT,
  topic_tags TEXT[] NOT NULL DEFAULT '{}',
  ai_relevance_score FLOAT,
  used_in_newsletter_id UUID REFERENCES newsletters(id),
  fetched_date DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_curated_content_date ON curated_content(fetched_date, ai_relevance_score DESC);

-- ============================================
-- RLS POLICIES
-- ============================================

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

ALTER TABLE user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users manage own roles" ON user_roles FOR ALL USING (auth.uid() = user_id);

ALTER TABLE user_businesses ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users manage own businesses" ON user_businesses FOR ALL USING (auth.uid() = user_id);

ALTER TABLE user_news_prefs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users manage own news prefs" ON user_news_prefs FOR ALL USING (auth.uid() = user_id);

ALTER TABLE user_sources ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users manage own sources" ON user_sources FOR ALL USING (auth.uid() = user_id);

ALTER TABLE email_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users view own events" ON email_events FOR SELECT USING (auth.uid() = user_id);

ALTER TABLE bookmarks ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users manage own bookmarks" ON bookmarks FOR ALL USING (auth.uid() = user_id);

ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users manage own feedback" ON feedback FOR ALL USING (auth.uid() = user_id);

ALTER TABLE poll_responses ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users manage own poll responses" ON poll_responses FOR ALL USING (auth.uid() = user_id);

ALTER TABLE referrals ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users view own referrals" ON referrals FOR SELECT USING (auth.uid() = referrer_id OR auth.uid() = referred_id);

-- ============================================
-- TRIGGERS
-- ============================================

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER profiles_updated_at BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER user_roles_updated_at BEFORE UPDATE ON user_roles FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER user_businesses_updated_at BEFORE UPDATE ON user_businesses FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER user_news_prefs_updated_at BEFORE UPDATE ON user_news_prefs FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER newsletters_updated_at BEFORE UPDATE ON newsletters FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER newsletter_sections_updated_at BEFORE UPDATE ON newsletter_sections FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Auto-create profile on auth.users insert
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, first_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', '')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();
