#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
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
