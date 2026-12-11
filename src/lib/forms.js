/**
 * Single client-side form submission handler for WOLET.
 * Online submission is currently a preview placeholder.
 */

// TODO: Connect EmailJS, Formspree, or backend endpoint here when ready.
export async function submitForm(data) {
  return {
    ok: false,
    onlineSubmissionAvailable: false,
    payload: data,
    message:
      'Thanks! Online submissions are coming soon. Please call or WhatsApp our team on 077 692 6922.',
  };
}
