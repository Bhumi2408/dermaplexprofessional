// Web3Forms delivers form submissions by email. The access key is public by design
// (it can only send to the inbox it was created for), so it is safe in client code.
export const WEB3FORMS_KEY = "ba64950b-8ed7-4223-a508-3b8b18446b66";

export const THANK_YOU_PATH = "/thank-you/";

// Sends a form's fields to Web3Forms with fetch, so the visitor stays on the site
// instead of landing on Web3Forms' own success page. Resolves to { ok, message }.
export async function sendToWeb3Forms(form, { subject, source }) {
  const data = Object.fromEntries(new FormData(form));
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        ...data,
        access_key: WEB3FORMS_KEY,
        subject: subject || data.subject || "New enquiry from Dermaplex website",
        from_name: "Dermaplex Website",
        form: source,
        page: window.location.href,
      }),
    });
    const json = await res.json();
    return { ok: Boolean(json.success), message: json.message };
  } catch {
    return { ok: false, message: "Network error" };
  }
}

// Hidden spam trap: real visitors never tick it, bots usually do, and Web3Forms then drops the submission.
export function Honeypot() {
  return <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />;
}
