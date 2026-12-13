export type SubmitResult = { ok: true } | { ok: false; message: string };

/**
 * Sends form data to an external form service / API endpoint.
 * Success is reported ONLY when the endpoint responds with a 2xx status.
 */
export async function submitToEndpoint(endpoint: string, data: FormData, timeoutMs = 25000): Promise<SubmitResult> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      body: data,
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    if (res.ok) return { ok: true };
    let message = `The booking service responded with an error (status ${res.status}).`;
    try {
      const body = (await res.json()) as { error?: string; errors?: { message?: string }[] };
      const detail = body.error || body.errors?.map((e) => e.message).filter(Boolean).join(' ');
      if (detail) message = detail;
    } catch {
      /* non-JSON response */
    }
    return { ok: false, message };
  } catch (err) {
    const aborted = err instanceof DOMException && err.name === 'AbortError';
    return {
      ok: false,
      message: aborted
        ? 'The request timed out. Please check your connection and try again.'
        : 'We could not reach the booking service. Please check your connection and try again.',
    };
  } finally {
    window.clearTimeout(timer);
  }
}
