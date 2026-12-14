// Robokassa SuccessURL: the buyer comes back after paying. Set in the Robokassa account:
// Success URL = https://res-expo.com/api/payment-success (GET or POST — both work).
// The page only thanks the buyer; the order is marked paid by /api/payment-result.
import { robokassaConfig, readParams, checkSignature } from './_lib/robokassa.js';
import { returnRedirect } from './_lib/payment-return.js';

export default function handler(req, res) {
  const cfg = robokassaConfig();
  const p = readParams(req);
  // Signature (password #1) is valid → "payment received"; otherwise a neutral "checking" page.
  const valid = cfg.ok && checkSignature(cfg, p, 1);
  return returnRedirect(res, valid ? 'success' : 'pending', p);
}
