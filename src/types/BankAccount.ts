export interface BankAccount {
  id: string; label: string; bank: string; holder: string; number: string;
  accountType?: 'Savings' | 'Current' | 'NABIL GEN N' | 'SIDDHARTHA GEN - Z SAVING' | 'NORMAL SAVING'; branch?: string; mobile?: string; notes?: string;
   bankName?: string;
bankCode?: string | null;
cipsCode?: string | null;
qrSupported?: boolean;
}
export type Routes = {
  Tabs: undefined;
  Form: {account?: BankAccount} | undefined;
  Preview: {account: BankAccount};
};
