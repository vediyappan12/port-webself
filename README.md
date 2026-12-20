# Full Stack Developer Portfolio

A responsive full-stack developer portfolio built using **HTML, CSS, and vanilla JavaScript** only. It highlights Python backend skills, includes pointer-responsive 3D scenes, an interactive stack showcase, motion-led scroll reveals, and an Attendly face-recognition attendance-system case study with an interactive dashboard preview. The case study is a concept, not a connected application; no camera, face data, production records, or Python backend is active.

The contact form sends the visitor's name, email, mobile number, and message directly to `vediyappanbusiness77@gmail.com` using EmailJS. The `{{message}}` template variable contains a labeled, multiline block: `Name:`, `Email:`, `Mobile Number:`, and `Message:`. EmailJS Service ID, Template ID, and Public Key are configured in `script.js`. Confirm the Service ID and Template ID against the IDs shown in the EmailJS dashboard. The EmailJS template must use `{{to_email}}` as its recipient, `{{reply_to}}` as reply-to, and include `{{message}}` in the email body.

Deploy the site over HTTPS, or test it locally using an HTTP server (not by opening `index.html` directly as a `file://` URL). The form reports success or a useful EmailJS configuration error; actual delivery requires a valid, active service and template.

If EmailJS returns **403** because the website origin is not allowed, open **Account > Security** in the EmailJS dashboard and add the exact site origin shown in the form error to the allowed origins. Enter only the origin (scheme and hostname, plus a port if present), not a page path. Add each production or preview domain you use. For local testing, allow the origin actually shown, such as `http://localhost:5500`; `file://` pages are not supported. If the **403** mentions strict mode/private keys, do not add a private key to this frontend. Disable strict mode for this public browser integration in EmailJS account settings, or move email sending behind a secure backend. For **412 Precondition Failed** with `Gmail_API: Invalid grant`, open **Email Services** in EmailJS, select the Gmail service used by this form, choose **Reconnect Account**, and finish Google's authorization flow. Then send a test email. This error is an expired or revoked Gmail authorization; changing the website's public key or template variables will not fix it. For other **412** responses, use the displayed provider detail to verify the service connection, template recipient and variables (`to_email`, `reply_to`, and `message`).

The EmailJS public key is designed for browser use. Never put a private SMTP password or secret API key in frontend code.

## Run locally
1. Extract the ZIP.
2. Use VS Code + the Live Server extension (or another local HTTP server) to open the site at an `http://localhost` address. Do not open `index.html` directly as a `file://` URL; EmailJS blocks email submissions from that origin.
3. No build tools, npm packages, or backend are required.

## Personalize before publishing
Update the project examples and skill labels to match your experience, and verify the supplied name, phone number, email, and Tamil Nadu location. Add your GitHub and LinkedIn links if you want to share them. The Attendly case study includes a proposed local FastAPI/OpenCV setup sequence; its final Uvicorn command assumes application source that is not included in this static portfolio.

## Files
- `index.html` — page content and sections
- `style.css` — responsive styling, 3D scenes, animated stack showcase, attendance dashboard preview, case study, reading progress, and reduced-motion support
- `script.js` — mobile navigation, scroll reveal, pointer-responsive 3D tilt, stack showcase controls, dashboard tabs, EmailJS contact form, cursor glow, reading progress, current year
- `assets/profile.png` — supplied profile portrait

## Publish free
You can deploy this static site with GitHub Pages, Netlify, or Cloudflare Pages. For GitHub Pages, create a repository, upload these files, and enable Pages in repository Settings.
