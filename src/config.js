/* RT Briscoe — Configuration
 * Replace PAYSTACK_PUBLIC_KEY with your live key before going live.
 * Replace EMAILJS_* values with your EmailJS credentials.
 * Admin password should be changed via environment variable in production.
 */

export const PAYSTACK_PUBLIC_KEY =
  "pk_test_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"; // 🔑 Replace with your Paystack public key
export const EMAILJS_SERVICE_ID = "service_briscoe"; // 🔑 Replace with your EmailJS Service ID
export const EMAILJS_TEMPLATE_ID = "template_booking"; // 🔑 Replace with your EmailJS Template ID
export const EMAILJS_PUBLIC_KEY = "YOUR_EMAILJS_PUBLIC_KEY"; // 🔑 Replace with your EmailJS Public Key

export const ADMIN_PASSWORD = "briscoe2026"; // 🔑 Change this in production

export const COMPANY = {
  name: "R.T. Briscoe Nigeria Plc",
  email: "briscoemail@rtbriscoe.com",
  phone: "+234 809 393 6657",
  address: "18 Fatai Atere Way, Matori, Oshodi, Lagos State",
  website: "https://rtbriscoe.com",
};
