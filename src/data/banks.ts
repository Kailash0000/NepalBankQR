// bankCode is the bank's SWIFT/BIC code. Use null until it is verified.
// cipsCode= bankCodeCIPS

export interface Bank {
  bankName: string;
  bankCode: string | null;
  cipsCode?: string | null;
}

export const BANKS: Bank[] = [
  // Class A — Commercial Banks
  {bankName: 'Agricultural Development Bank Limited', bankCode: 'ADBLNPKA', cipsCode: '0301'},
  {bankName: 'Citizens Bank International Limited', bankCode: 'CTZNNPKA', cipsCode: '2001'},
  {bankName: 'Everest Bank Limited', bankCode: 'EVBLNPKA', cipsCode: '1001'},
  {bankName: 'Global IME Bank Limited', bankCode: 'GLBBNPKA', cipsCode: '1901'},
  {bankName: 'Himalayan Bank Limited', bankCode: 'HIMANPKA', cipsCode: '0701'},
  {bankName: 'Kumari Bank Limited', bankCode: 'KMBLNPKA', cipsCode: '1601'},
  {bankName: 'Laxmi Sunrise Bank Limited', bankCode: 'LXBLNPKA', cipsCode: '2201'},
  {bankName: 'Machhapuchchhre Bank Limited', bankCode: 'MBLNNPKA', cipsCode: '1501'},
  {bankName: 'Nabil Bank Limited', bankCode: 'NARBNPKA', cipsCode: '0401'},
  {bankName: 'Nepal Bank Limited', bankCode: 'NEBLNPKA', cipsCode: '0101'},
  {bankName: 'Nepal Investment Mega Bank Limited', bankCode: 'NIBLNPKT', cipsCode: '0501'},
  {bankName: 'Nepal SBI Bank Limited', bankCode: 'NSBINPKA', cipsCode: '0801'},
  {bankName: 'NIC Asia Bank Limited', bankCode: 'NICENPKA', cipsCode: '2301'},
  {bankName: 'NMB Bank Limited', bankCode: 'NMBBNPKA', cipsCode: '2501'},
  {bankName: 'Prabhu Bank Limited', bankCode: 'PRVUNPKA', cipsCode: '2601'},
  {bankName: 'Prime Commercial Bank Limited', bankCode: 'PCBLNPKA', cipsCode: '2101'},
  {bankName: 'Rastriya Banijya Bank Limited', bankCode: 'RBBANPKA', cipsCode: '0201'},
  {bankName: 'Sanima Bank Limited', bankCode: 'SNMANPKA', cipsCode: '4501'},
  {bankName: 'Siddhartha Bank Limited', bankCode: 'SIDDNPKA', cipsCode: '1801'},
  {bankName: 'Standard Chartered Bank Nepal Limited', bankCode: 'SCBLNPKA', cipsCode: '0601'},

  // Class B — Development Banks
  {bankName: 'Garima Bikas Bank Limited', bankCode: 'GARINPKA', cipsCode: '6601'},
  {bankName: 'Jyoti Bikas Bank Limited', bankCode: 'JBBLNPKA', cipsCode: '6001'},
  {bankName: 'Kamana Sewa Bikas Bank Limited', bankCode: 'KSBLNPKA', cipsCode: '6801'},
  {bankName: 'Lumbini Bikas Bank Limited', bankCode: 'LUBLNPKA', cipsCode: '5401'},
  {bankName: 'Mahalaxmi Bikas Bank Limited', bankCode: 'MABLNPKA', cipsCode: '9931'},
  {bankName: 'Muktinath Bikas Bank Limited', bankCode: 'MNBLNPKA', cipsCode: '7201'},
  {bankName: 'Shine Resunga Development Bank Limited', bankCode: 'SHRDNPKA', cipsCode: '8101'},
  {bankName: 'Narayani Development Bank Limited', bankCode: 'NDBLNPKA', cipsCode: '7605'},
  {bankName: 'Karnali Development Bank Limited', bankCode: 'KDBLNPKA', cipsCode: null},
  {bankName: 'Excel Development Bank Limited', bankCode: 'EDBLNPKA', cipsCode: '7502'},
  {bankName: 'Miteri Development Bank Limited', bankCode: 'MIDBNPKA', cipsCode: '7509'},
  {bankName: 'Corporate Development Bank Limited', bankCode: '	CDBLNPKA', cipsCode: '9908'},
  {bankName: 'Sindhu Bikas Bank Limited', bankCode: null, cipsCode: '6401'},
  {bankName: 'Salapa Bikas Bank Limited', bankCode: null, cipsCode: '7608'},
  {bankName: 'Green Development Bank Limited', bankCode: null, cipsCode: '7517'},
  {bankName: 'Sangrila Development Bank Limited', bankCode: 'SGBBNPKA', cipsCode: '7301'},
  {bankName: 'Saptakoshi Development Bank Limited', bankCode: null, cipsCode: '5901'},

// Class C — Finance Companies
{bankName: 'Nepal Finance Limited', bankCode: 'NEPLNPKA', cipsCode: '7701'},
{bankName: 'Nepal Share Markets and Finance Limited', bankCode: 'NSMFNPKA', cipsCode: null},
{bankName: 'Goodwill Finance Limited', bankCode: 'GOFLNPKA', cipsCode: '9001'},
{bankName: 'Progressive Finance Limited', bankCode: 'PROFNPKA', cipsCode: '9902'},
{bankName: 'Janaki Finance Company Limited', bankCode: 'JFCLNPKA', cipsCode: '7604'},
{bankName: 'Pokhara Finance Limited', bankCode: 'POFLNPKA', cipsCode: '9905'},
{bankName: 'Multipurpose Finance Limited', bankCode: 'MUFLNPKA', cipsCode: '7607'},
{bankName: 'Capital Merchant Banking & Finance Limited', bankCode: 'CMBFNPKA', cipsCode: null},
{bankName: 'Guheshwori Merchant Banking & Finance Limited', bankCode: 'GMBLNPKA', cipsCode: '9915'},
{bankName: 'ICFC Finance Limited', bankCode: 'ICFCNPKA', cipsCode: '9919'},
{bankName: 'Manjushree Finance Limited', bankCode: 'MAFLNPKA', cipsCode: '9935'},
{bankName: 'Reliance Finance Limited', bankCode: 'REFLNPKA', cipsCode: '9939'},
{bankName: 'Gurkhas Finance Limited', bankCode: 'GORLNPKA', cipsCode: '8301'},
{bankName: 'Shree Investment & Finance Company Limited', bankCode: 'SIFCNPKA', cipsCode: '9201'},
{bankName: 'Central Finance Limited', bankCode: 'CEFLNPKA', cipsCode: '9906'},
{bankName: 'Best Finance Limited', bankCode: 'BFLLNPKA', cipsCode: '7516'},

// Infrastructure Development Bank
{bankName: 'Nepal Infrastructure Bank Limited', bankCode: 'NIFRNPKA', cipsCode: '7518'},
];

const key = (name: string) =>
  name.replace(/\s+(limited|ltd\.?)$/i, '').toLowerCase();

/** Also matches names saved without "Limited". */
export const findBank = (name: string) =>
  BANKS.find(b => key(b.bankName) === key(name));
