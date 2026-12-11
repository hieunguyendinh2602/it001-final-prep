export interface StyleViolation {
  type: 'banned' | 'gotcha' | 'compact-hint';
  line: number;
  message: string;
}

export interface StyleCheckReport {
  hasBannedViolations: boolean;
  bannedMatches: StyleViolation[];
  styleHints: StyleViolation[];
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function analyzeCppStyle(code: string, bannedKeywords: string[]): StyleCheckReport {
  const lines = code.split(/\r?\n/);
  const bannedMatches: StyleViolation[] = [];
  const styleHints: StyleViolation[] = [];

  lines.forEach((rawLine, idx) => {
    const lineNum = idx + 1;

    // 1. Check banned keywords across ENTIRE line (including comments, matching Wecode scanner behavior!)
    for (const kw of bannedKeywords) {
      const isAlpha = /^[a-zA-Z_][a-zA-Z0-9_]*$/.test(kw);
      const regex = isAlpha
        ? new RegExp(`\\b${escapeRegExp(kw)}\\b`, 'i')
        : new RegExp(escapeRegExp(kw));
      if (regex.test(rawLine)) {
        const inComment = rawLine.trimStart().startsWith('//') || rawLine.includes('//');
        bannedMatches.push({
          type: 'banned',
          line: lineNum,
          message: inComment
            ? `Phát hiện từ khóa/ký hiệu cấm "${kw}" (lưu ý: máy chấm Wecode quét cả trong comment!).`
            : `Phát hiện từ khóa/ký hiệu bị cấm "${kw}" theo ràng buộc đề bài.`,
        });
      }
    }

    // 2. Gotcha checks (ignore pure comment lines for syntax gotchas)
    const codePart = rawLine.split('//')[0];

    if (/\bif\s*\([^=!<>()]*[^=!<>]=[^=][^)]*\)/.test(codePart)) {
      styleHints.push({
        type: 'gotcha',
        line: lineNum,
        message: 'Nghi ngờ dùng nhầm phép gán (=) thay vì so sánh bằng (==) trong điều kiện if(...).',
      });
    }

    if (/\bif\s+\(/.test(codePart) || /\bwhile\s+\(/.test(codePart) || /\s>>\s|\s<<\s/.test(codePart)) {
      styleHints.push({
        type: 'compact-hint',
        line: lineNum,
        message: 'Gợi ý wecode-cpp-style-guide: viết gọn bỏ khoảng trắng thừa (vd: if(a<0), cin>>a;).',
      });
    }
  });

  // Whole-file gotchas
  if (/\bcin\s*>>/.test(code) && /\bgetline\s*\(/.test(code) && !/cin\.ignore|cin\s*>>\s*ws/.test(code)) {
    styleHints.push({
      type: 'gotcha',
      line: 1,
      message: 'Có trộn cin>> và getline() nhưng chưa thấy cin.ignore() hoặc cin>>ws để xóa Enter dư.',
    });
  }

  if (/\bnew\s+\w+\s*\[/.test(code) && !/\bdelete\s*\[\s*\]/.test(code)) {
    styleHints.push({
      type: 'gotcha',
      line: 1,
      message: 'Có cấp phát mảng động new[...] nhưng chưa thấy giải phóng delete[].',
    });
  }

  return {
    hasBannedViolations: bannedMatches.length > 0,
    bannedMatches,
    styleHints,
  };
}
