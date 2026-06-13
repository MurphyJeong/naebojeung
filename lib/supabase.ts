import { createClient } from '@supabase/supabase-js';
import type { UserInput } from '@/lib/matcher';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// match_logs 테이블에 검색 로그 저장
export async function saveMatchLog(input: UserInput, matchedCount: number) {
  const { error } = await supabase.from('match_logs').insert({
    business_type:    input.businessType,
    business_entity:  input.businessEntity,
    region:           input.region,
    annual_revenue:   input.annualRevenue,
    years_in_business: input.yearsInBusiness,
    credit_score:     input.creditScore,
    has_delinquency:  input.hasDelinquency,
    online_sales:     input.onlineSales,
    matched_count:    matchedCount,
  });

  if (error) {
    // 로그 저장 실패해도 서비스는 정상 동작
    console.error('[match_logs] insert error:', error.message);
  }
}

// match_logs 전체 읽기 (최신순)
export async function getMatchLogs() {
  const { data, error } = await supabase
    .from('match_logs')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(50);

  if (error) {
    console.error('[match_logs] select error:', error.message);
    return [];
  }
  return data;
}
