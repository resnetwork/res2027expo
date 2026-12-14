// Robokassa FailURL: the buyer cancelled or the payment did not go through. Set in the Robokassa account:
// Fail URL = https://res-expo.com/api/payment-fail (GET or POST — both work).
import { readParams } from './_lib/robokassa.js';
import { returnRedirect } from './_lib/payment-return.js';

export default function handler(req, res) {
  return returnRedirect(res, 'fail', readParams(req));
}
