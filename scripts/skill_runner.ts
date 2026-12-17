import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-bao-chi",
  "title": "AI Báo Chí - Draft news articles and press releases | Soạn tin tức và thông cáo báo chí",
  "description": "Draft news articles and press releases. Soạn tin tức và thông cáo báo chí. Target: Editors / Biên tập viên.",
  "prompts": [
    "Cần chuyển hóa biên bản sự kiện, số liệu báo cáo hoặc thông tin nội bộ thành một bản tin tức đăng báo điện tử, tạp chí hoặc cổng thông tin doanh nghiệp",
    "Cần soạn Thông cáo báo chí (Press Release) cho sự kiện ra mắt sản phẩm, ký kết hợp tác chiến lược, công bố kết quả kinh doanh, giải thưởng hoặc xử lý khủng hoảng truyền thông",
    "Cần rút gọn hoặc viết lại đoạn Sapo (Lead) theo đúng công thức 5W1H để giữ chân độc giả ngay trong 3 giây đầu tiên"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
