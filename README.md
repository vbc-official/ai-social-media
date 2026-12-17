# AI Social Media

> **EN:** Write posts and schedule social media calendars | **VI:** Viết bài và lên lịch đăng trên mạng xã hội
> **Target Users / Đối tượng:** Fanpage Admins / Quản trị viên fanpage | **Group:** Priority #5 (AI Social Media) | **Categories:** `Popular, Marketing, Writing`

Write posts and schedule social media calendars. Viết bài và lên lịch đăng trên mạng xã hội.

---

## When to Use / Khi nào sử dụng

- Khi người dùng cần lên kế hoạch bài đăng tuần/tháng cho fanpage hoặc đa kênh mạng xã hội.
- Khi cần viết bài truyền thông sản phẩm, bài chia sẻ kiến thức, bài bắt trend hoặc bài kéo tương tác.
- Khi cần chuyển thể một thông điệp cốt lõi sang nhiều nền tảng khác nhau (Facebook, Instagram, Threads, LinkedIn, Zalo OA).
- Khi cần cải thiện hook mở đầu, lời kêu gọi hành động (CTA) hoặc tạo 2 phiên bản A/B để test hiệu quả chạy quảng cáo/đăng tự nhiên.

## Workflow / Quy trình thực hiện

1. Phân bổ 4 Trụ cột Nội dung (4-Pillar Content Mix)
2. Định dạng Chuẩn từng Nền tảng (Platform Formatting)
3. Lập Bảng Lịch Nội dung (Content Calendar)
4. Công thức Viết Bài & Quy tắc Hook - Body - CTA - Hashtag
5. Đo lường Tương tác & A/B Captioning

## Inside This Skill / Tài liệu bên trong

- [skills/ai-social-media/SKILL.md](./skills/ai-social-media/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-social-media/references/templates.md](./skills/ai-social-media/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-social-media.git
```

### Antigravity (Plugin)
Copy `ai-social-media/` into your plugins directory / Chép thư mục `ai-social-media/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-social-media\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-social-media/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-social-media/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-social-media/SKILL.md` and bilingual templates in `skills/ai-social-media/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Khi người dùng cần lên kế hoạch bài đăng tuần/tháng cho fanpage hoặc đa kênh mạng xã hội"*
- *"Khi cần viết bài truyền thông sản phẩm, bài chia sẻ kiến thức, bài bắt trend hoặc bài kéo tương tác"*
- *"Khi cần chuyển thể một thông điệp cốt lõi sang nhiều nền tảng khác nhau (Facebook, Instagram, Threads, LinkedIn, Zalo OA)"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
