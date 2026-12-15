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

function stripAnsi(text: string): string {
  // eslint-disable-next-line no-control-regex
  return text.replace(/\u001b\[[0-9;]*[a-zA-Z]/g, '');
}

async function runViaGodbolt(code: string, stdin: string, start: number): Promise<CompileRunResult> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch('https://godbolt.org/api/compiler/g142/compile', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        source: code,
        options: {
          userArguments: '-std=c++17 -w -fno-diagnostics-color',
          executeParameters: { stdin: stdin || '' },
          compilerOptions: { executorRequest: true },
        },
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`Godbolt HTTP ${response.status}`);
    }

    const data = await response.json();
    const buildCode = data.buildResult?.code ?? 0;
    const buildStderr = stripAnsi(
      (data.buildResult?.stderr ?? []).map((l: { text?: string }) => l.text ?? '').join('\n')
    ).trim();
    const stdout = (data.stdout ?? []).map((l: { text?: string }) => l.text ?? '').join('\n');
    const stderr = stripAnsi(
      (data.stderr ?? []).map((l: { text?: string }) => l.text ?? '').join('\n')
    ).trim();

    if (buildCode !== 0) {
      return {
        ok: false,
        status: String(buildCode),
        stdout: '',
        stderr: '',
        compilerError: buildStderr || 'Lỗi biên dịch không xác định.',
        durationMs: Math.round(performance.now() - start),
      };
    }

    if (data.timedOut) {
      return {
        ok: false,
        status: '-1',
        stdout,
        stderr: 'Chương trình chạy quá thời gian cho phép (kiểm tra vòng lặp vô tận).',
        compilerError: '',
        durationMs: Math.round(performance.now() - start),
      };
    }

    const exitCode = Number(data.code ?? 0);
    return {
      ok: exitCode === 0,
      status: String(exitCode),
      stdout,
      stderr,
      compilerError: '',
      durationMs: Math.round(performance.now() - start),
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}

async function runViaWandbox(code: string, stdin: string, start: number): Promise<CompileRunResult> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 16000);

  try {
    const response = await fetch('https://wandbox.org/api/compile.json', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        code,
        compiler: 'gcc-13.2.0',
        options: 'gnu++17',
        stdin: stdin || '',
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`Wandbox HTTP ${response.status}`);
    }

    const data = await response.json();
    const rawCompilerMsg = stripAnsi((data.compiler_error || data.compiler_message || '').trim());
    const stdout = data.program_output ?? '';
    const stderr = stripAnsi((data.program_error ?? '').trim());
    const exitStatus = String(data.status ?? '0');

    // Treat container runtime failures as transient so caller can handle/report clearly
    if (/OCI runtime error|crun: clone|Resource temporarily unavailable/i.test(stderr)) {
      throw new Error(`Wandbox container busy: ${stderr}`);
    }

    // Only treat compiler output as a blocking error when compilation failed or contains "error:"
    const hasFatalCompileError =
      /\berror:/i.test(rawCompilerMsg) || (exitStatus !== '0' && rawCompilerMsg.length > 0 && stdout.length === 0);

    return {
      ok: exitStatus === '0' && !hasFatalCompileError,
      status: exitStatus,
      stdout,
      stderr,
      compilerError: hasFatalCompileError ? rawCompilerMsg : '',
      durationMs: Math.round(performance.now() - start),
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export async function compileAndRunCpp(code: string, stdin: string): Promise<CompileRunResult> {
  const start = performance.now();

  try {
    return await runViaGodbolt(code, stdin, start);
  } catch (godboltErr) {
    try {
      return await runViaWandbox(code, stdin, start);
    } catch (wandboxErr) {
      const isTimeout =
        (godboltErr instanceof DOMException && godboltErr.name === 'AbortError') ||
        (wandboxErr instanceof DOMException && wandboxErr.name === 'AbortError');
      return {
        ok: false,
        status: '-1',
        stdout: '',
        stderr: '',
        compilerError: '',
        durationMs: Math.round(performance.now() - start),
        networkError: isTimeout
          ? 'Quá thời gian chờ máy chủ biên dịch. Kiểm tra vòng lặp vô tận hoặc thử lại.'
          : 'Máy chủ biên dịch C++ online đang bận. Vui lòng thử bấm Chạy lại sau vài giây.',
      };
    }
  }
}
