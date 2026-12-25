import {findBank} from '../data/banks';
import {BankAccount} from '../types/BankAccount';
/** Three fields, plus bankCodeCIPS where set. Returns null if the bank has no verified code. */
export function qrPayload(a: BankAccount): string | null {
  const {bankCode, cipsCode: bankCodeCIPS} = findBank(a.bank) ?? {};
  return bankCode
    ? JSON.stringify({accountNumber: a.number, accountName: a.holder, bankCode, bankCodeCIPS})
    : null;
}
const tidy = (s = '') => s.trim().replace(/\s+/g, ' ');
export function validate(a: BankAccount) {
  const v: BankAccount = {...a, bank: tidy(a.bank), holder: tidy(a.holder),
    number: a.number.replace(/\s/g, ''), branch: tidy(a.branch),
    mobile: tidy(a.mobile), notes: tidy(a.notes), label: tidy(a.label)};
  const bank = findBank(v.bank);
  v.bank = bank?.bankName ?? v.bank;
  const error = !bank ? 'Select a bank from the list.'
    : !bank.bankCode || !bank.cipsCode ? 'This bank is not supported yet, so a QR cannot be made.'
    : bank.cipsCode && !v.accountType ? 'Select the account type.'
    : !v.holder ? 'Enter the account holder name.'
    : !v.number ? 'Enter the account number.'
    : !/^[A-Za-z0-9-]{5,30}$/.test(v.number) ? 'Account number must be 5–30 letters, digits or hyphens.'
    : v.mobile && !/^\d{10}$/.test(v.mobile) ? 'Mobile number must be 10 digits.' : '';
  v.label = v.label || `My ${v.bank} account`;
  return {error, value: v};
}
