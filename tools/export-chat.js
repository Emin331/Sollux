// Exports the conversation log (JSONL transcript) to conversation-log/,
// removing secrets and unrelated personal data, and lists the skills / plugins /
// MCP servers / tools that were used.
// usage: node tools/export-chat.js <path/to/transcript.jsonl>
const fs = require('fs');
const path = require('path');
const os = require('os');

const root = path.join(__dirname, '..');
const src = process.argv[2];
if (!src) { console.error('usage: node tools/export-chat.js <path/to/transcript.jsonl>'); process.exit(1); }

const user = os.userInfo().username;
const REDACT = [
  [/[A-Za-z0-9._%+-]+@gmail\.com/g, '<redacted-email>'],
  [new RegExp('C:\\\\Users\\\\' + user, 'gi'), 'C:\\Users\\<user>'],
  [new RegExp('C:\\Users\\' + user, 'gi'), 'C:\Users\<user>'],
  [new RegExp('/c/Users/' + user, 'gi'), '/c/Users/<user>'],
  [new RegExp('C:/Users/' + user, 'gi'), 'C:/Users/<user>'],
  [/(sk-ant-[A-Za-z0-9_-]{10,})/g, '<redacted-key>'],
  [/(ghp_[A-Za-z0-9]{20,})/g, '<redacted-token>'],
  [/("(?:api[_-]?key|token|password|secret|authorization)"\s*:\s*")[^"]+"/gi, '$1<redacted>"'],
];
const clean = s => REDACT.reduce((t, [re, to]) => t.replace(re, to), s).split(user).join('<user>');

const messages = [];
const used = { tools: {}, skills: new Set(), mcpServers: new Set() };
for (const line of fs.readFileSync(src, 'utf8').split('\n')) {
  if (!line.trim()) continue;
  let e; try { e = JSON.parse(line); } catch (x) { continue; }
  if (!e.message) continue;
  // drop large binary payloads (screenshots) — keep a placeholder
  const content = Array.isArray(e.message.content) ? e.message.content.map(c => {
    if (c.type === 'image') return { type: 'image', note: '<screenshot omitted>' };
    if (c.type === 'tool_result' && Array.isArray(c.content)) return { ...c, content: c.content.map(x => x.type === 'image' ? { type: 'image', note: '<screenshot omitted>' } : x) };
    if (c.type === 'tool_use') {
      used.tools[c.name] = (used.tools[c.name] || 0) + 1;
      if (c.name === 'Skill' && c.input && c.input.skill) used.skills.add(c.input.skill);
      const m = c.name.match(/^mcp__(.+?)__/); if (m) used.mcpServers.add(m[1]);
    }
    return c;
  }) : e.message.content;
  messages.push({ timestamp: e.timestamp, role: e.message.role || e.type, model: e.message.model, content });
}

const outDir = path.join(root, 'conversation-log');
fs.mkdirSync(outDir, { recursive: true });
const data = {
  exportedAt: new Date().toISOString(),
  note: 'Secrets and unrelated personal data removed; screenshots replaced with placeholders.',
  used: { tools: used.tools, skills: [...used.skills], mcpServers: [...used.mcpServers] },
  messages,
};
fs.writeFileSync(path.join(outDir, 'conversation.json'), clean(JSON.stringify(data, null, 1)));
console.log('exported', messages.length, 'messages ->', path.join(outDir, 'conversation.json'));
console.log('tools:', Object.keys(used.tools).join(', '));
