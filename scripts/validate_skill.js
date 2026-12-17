#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

function printPrompts() {
  SKILL_SPEC.prompts.forEach((p, i) => console.log(`${i + 1}. ${p}`));
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
