import { Resend } from "resend";

declare global {
  // eslint-disable-next-line no-var
  var __resend: Resend | undefined;
}

const resend = globalThis.__resend ?? new Resend(process.env.RESEND_API_KEY);

if (process.env.NODE_ENV !== "production") {
  globalThis.__resend = resend;
}

export default resend;
