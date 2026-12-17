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
  "slug": "ai-social-media",
  "title": "AI Social Media - Write posts and schedule social media calendars | Viết bài và lên lịch đăng trên mạng xã hội",
  "description": "Write posts and schedule social media calendars. Viết bài và lên lịch đăng trên mạng xã hội. Target: Fanpage Admins / Quản trị viên fanpage.",
  "prompts": [
    "Khi người dùng cần lên kế hoạch bài đăng tuần/tháng cho fanpage hoặc đa kênh mạng xã hội",
    "Khi cần viết bài truyền thông sản phẩm, bài chia sẻ kiến thức, bài bắt trend hoặc bài kéo tương tác",
    "Khi cần chuyển thể một thông điệp cốt lõi sang nhiều nền tảng khác nhau (Facebook, Instagram, Threads, LinkedIn, Zalo OA)"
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
