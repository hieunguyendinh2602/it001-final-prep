export interface CompileRunResult {
  ok: boolean;
  status: string;
  stdout: string;
  stderr: string;
  compilerError: string;
  durationMs: number;
  networkError?: string;
}

export function normalizeJudgeOutput(text: string): string {
  return text
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.replace(/\s+$/g, ''))
    .join('\n')
    .trim();
}

export async function compileAndRunCpp(code: string, stdin: string): Promise<CompileRunResult> {
  const start = performance.now();
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 18000);

  try {
    const response = await fetch('https://wandbox.org/api/compile.json', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        code,
        compiler: 'gcc-head',
        options: 'warning,gnu++17',
        stdin: stdin || '',
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      return {
        ok: false,
        status: String(response.status),
        stdout: '',
        stderr: '',
        compilerError: '',
        durationMs: Math.round(performance.now() - start),
        networkError: `API trả về mã lỗi HTTP ${response.status}. Vui lòng thử lại.`,
      };
    }

    const data = await response.json();
    const compilerError = (data.compiler_error || data.compiler_message || '').trim();
    const stdout = data.program_output ?? '';
    const stderr = data.program_error ?? '';
    const exitStatus = String(data.status ?? '0');

    return {
      ok: exitStatus === '0' && compilerError.length === 0,
      status: exitStatus,
      stdout,
      stderr,
      compilerError,
      durationMs: Math.round(performance.now() - start),
    };
  } catch (err) {
    const msg =
      err instanceof DOMException && err.name === 'AbortError'
        ? 'Quá thời gian chờ (18s). Kiểm tra vòng lặp vô tận hoặc kết nối mạng.'
        : 'Không kết nối được tới API biên dịch C++ online. Hãy kiểm tra internet.';
    return {
      ok: false,
      status: '-1',
      stdout: '',
      stderr: '',
      compilerError: '',
      durationMs: Math.round(performance.now() - start),
      networkError: msg,
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}
