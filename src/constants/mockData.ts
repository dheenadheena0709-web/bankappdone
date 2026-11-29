export interface Transaction {
  id: string;
  date: string;
  time: string;
  senderName: string;
  transferMode: string;
  status: 'Success' | 'Pending' | 'Failed';
  narration: string;
  refNo: string;
  withdrawal: number | null; // Debit in Red
  deposit: number | null;    // Credit in Green
  balance: number;
  category: string;
  type: 'debit' | 'credit';
  amountText: string;
  description?: string;
  mode?: string;
  amount?: number;
  bankName?: string;
  branchName?: string;
  displayParticulars?: string;
}

export interface PayeeContact {
  id: string;
  initials: string;
  name: string;
  bank: string;
  accNumber: string;
  ifsc?: string;
  color: string;
  avatarBg: string;
}

export interface ElectricityBiller {
  id: string;
  name: string;
  state: string;
  code: string;
  iconBg: string;
  dueAmount?: number;
  consumerNo?: string;
  dueDate?: string;
}

// Balance: 12,00,00,00,000 INR
// Balance: 12,00,00,00,000 INR
export const FIXED_BALANCE_AMOUNT = 12000000000.00;
export const FIXED_BALANCE_DISPLAY = '12,00,00,00,000.00';

// Transaction History: GREEN LEAF SWIFT at 1st, Acc Opening Deposit at 2nd
export const INITIAL_LEDGER_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-swift-greenleaf-01',
    date: '23/09/2026',
    time: '11:43 AM',
    senderName: 'GREEN LEAF',
    transferMode: 'SWIFT',
    status: 'Success',
    narration: 'SWIFT INWARD REMITTANCE / SENDER: GREEN LEAF / VALUE DT: 23-SEP-2026',
    displayParticulars: 'SWIFT Inward Remittance / GREEN LEAF',
    bankName: 'Barclays Bank UK',
    branchName: 'London Corporate Branch',
    refNo: 'SWIFT-GL-23092026-88910',
    withdrawal: null,
    deposit: 12000000000.00,
    balance: 12000000000.00,
    category: 'Inward Remittance',
    type: 'credit',
    amountText: '12,00,00,00,000.00'
  },
  {
    id: 'tx-opening-deposit-01',
    date: '09/09/2026',
    time: '10:47 AM',
    senderName: 'Acc Opening Deposit',
    transferMode: 'Cash/Direct Deposit',
    status: 'Success',
    narration: 'Acc Opening Deposit',
    displayParticulars: 'Account Opening Deposit',
    bankName: 'HSBC India',
    branchName: 'HSBC Fort Main Branch, Mumbai',
    refNo: 'DEP-09092026-1047',
    withdrawal: null,
    deposit: 10000.00,
    balance: 10000.00,
    category: 'Acc Opening Deposit',
    type: 'credit',
    amountText: '10,000.00'
  }
];

// Transaction History for Raja Gopal: Jan 2025 opening (₹25,000.00) -> Jun 2026 closing (₹21,34,034.18)
// Feb 2026 onwards: Credits only (zero debits)
export const RAJA_GOPAL_TRANSACTIONS: Transaction[] = [
  // Cycle 13: June 2026 (Credit Only)
  {
    id: 'tx-raja-32',
    date: '26/06/2026',
    time: '11:18 AM',
    senderName: 'First Source Solutions Pvt Ltd',
    transferMode: 'NEFT',
    status: 'Success',
    narration: 'NEFT/INWARD/FIRST SOURCE SOLUTIONS PVT LTD/MUMBAI FORT BRANCH/SETTLEMENT JUN 2026',
    displayParticulars: 'NEFT Inward Credit / First Source Solutions Pvt Ltd',
    bankName: 'HSBC',
    branchName: 'Mumbai Fort Branch',
    refNo: 'NEFT-FSS-26062026-4198',
    withdrawal: null,
    deposit: 283590.00,
    balance: 2134034.18,
    category: 'Inward Remittance',
    type: 'credit',
    amountText: '2,83,590.00'
  },
  // Cycle 12: May 2026 (Credit Only)
  {
    id: 'tx-raja-31',
    date: '17/05/2026',
    time: '10:42 AM',
    senderName: 'First Source Solutions Pvt Ltd',
    transferMode: 'NEFT',
    status: 'Success',
    narration: 'NEFT/INWARD/FIRST SOURCE SOLUTIONS PVT LTD/MUMBAI FORT BRANCH/SETTLEMENT MAY 2026',
    displayParticulars: 'NEFT Inward Credit / First Source Solutions Pvt Ltd',
    bankName: 'HSBC',
    branchName: 'Mumbai Fort Branch',
    refNo: 'NEFT-FSS-17052026-3842',
    withdrawal: null,
    deposit: 264820.00,
    balance: 1850444.18,
    category: 'Inward Remittance',
    type: 'credit',
    amountText: '2,64,820.00'
  },
  // Cycle 11: April 2026 (Credit Only)
  {
    id: 'tx-raja-30',
    date: '06/04/2026',
    time: '02:15 PM',
    senderName: 'First Source Solutions Pvt Ltd',
    transferMode: 'NEFT',
    status: 'Success',
    narration: 'NEFT/INWARD/FIRST SOURCE SOLUTIONS PVT LTD/MUMBAI FORT BRANCH/SETTLEMENT APR 2026',
    displayParticulars: 'NEFT Inward Credit / First Source Solutions Pvt Ltd',
    bankName: 'HSBC',
    branchName: 'Mumbai Fort Branch',
    refNo: 'NEFT-FSS-06042026-3519',
    withdrawal: null,
    deposit: 272450.00,
    balance: 1585624.18,
    category: 'Inward Remittance',
    type: 'credit',
    amountText: '2,72,450.00'
  },
  // Cycle 10: February 2026 (Credit Only — No Debits from Feb 2026)
  {
    id: 'tx-raja-29',
    date: '23/02/2026',
    time: '11:35 AM',
    senderName: 'First Source Solutions Pvt Ltd',
    transferMode: 'NEFT',
    status: 'Success',
    narration: 'NEFT/INWARD/FIRST SOURCE SOLUTIONS PVT LTD/MUMBAI FORT BRANCH/SETTLEMENT FEB 2026',
    displayParticulars: 'NEFT Inward Credit / First Source Solutions Pvt Ltd',
    bankName: 'HSBC',
    branchName: 'Mumbai Fort Branch',
    refNo: 'NEFT-FSS-23022026-3104',
    withdrawal: null,
    deposit: 258640.00,
    balance: 1313174.18,
    category: 'Inward Remittance',
    type: 'credit',
    amountText: '2,58,640.00'
  },
  // Cycle 9: January 2026 (Last cycle with outward transfers)
  {
    id: 'tx-raja-28',
    date: '13/01/2026',
    time: '12:10 PM',
    senderName: 'Mithun Chakaravarthi',
    transferMode: 'IMPS',
    status: 'Success',
    narration: 'IMPS/OUTWARD/MITHUN CHAKARAVARTHI/HDFC BANK SALEM BRANCH',
    displayParticulars: 'IMPS Transfer / Mithun Chakaravarthi',
    bankName: 'HDFC Bank Ltd',
    branchName: 'Salem Branch, HDFC Bank',
    refNo: 'IMPS-HDFC-13012026-9921',
    withdrawal: 57500.00,
    deposit: null,
    balance: 1054534.18,
    category: 'Fund Transfer',
    type: 'debit',
    amountText: '57,500.00'
  },
  {
    id: 'tx-raja-27',
    date: '12/01/2026',
    time: '04:25 PM',
    senderName: 'Aswanth Kumar',
    transferMode: 'IMPS',
    status: 'Success',
    narration: 'IMPS/OUTWARD/ASWANTH KUMAR/ICICI BANK SALEM BRANCH',
    displayParticulars: 'IMPS Transfer / Aswanth Kumar',
    bankName: 'ICICI Bank Ltd',
    branchName: 'Salem Branch, ICICI Bank',
    refNo: 'IMPS-ICIC-12012026-8814',
    withdrawal: 62495.00,
    deposit: null,
    balance: 1112034.18,
    category: 'Fund Transfer',
    type: 'debit',
    amountText: '62,495.00'
  },
  {
    id: 'tx-raja-26',
    date: '12/01/2026',
    time: '11:05 AM',
    senderName: 'First Source Solutions Pvt Ltd',
    transferMode: 'NEFT',
    status: 'Success',
    narration: 'NEFT/INWARD/FIRST SOURCE SOLUTIONS PVT LTD/MUMBAI FORT BRANCH/SETTLEMENT JAN 2026',
    displayParticulars: 'NEFT Inward Credit / First Source Solutions Pvt Ltd',
    bankName: 'HSBC',
    branchName: 'Mumbai Fort Branch',
    refNo: 'NEFT-FSS-12012026-2790',
    withdrawal: null,
    deposit: 265800.00,
    balance: 1174529.18,
    category: 'Inward Remittance',
    type: 'credit',
    amountText: '2,65,800.00'
  },
  // Cycle 8: December 2025
  {
    id: 'tx-raja-25',
    date: '03/12/2025',
    time: '11:48 AM',
    senderName: 'Mithun Chakaravarthi',
    transferMode: 'IMPS',
    status: 'Success',
    narration: 'IMPS/OUTWARD/MITHUN CHAKARAVARTHI/HDFC BANK SALEM BRANCH',
    displayParticulars: 'IMPS Transfer / Mithun Chakaravarthi',
    bankName: 'HDFC Bank Ltd',
    branchName: 'Salem Branch, HDFC Bank',
    refNo: 'IMPS-HDFC-03122025-8412',
    withdrawal: 75100.00,
    deposit: null,
    balance: 908729.18,
    category: 'Fund Transfer',
    type: 'debit',
    amountText: '75,100.00'
  },
  {
    id: 'tx-raja-24',
    date: '02/12/2025',
    time: '03:52 PM',
    senderName: 'Aswanth Kumar',
    transferMode: 'IMPS',
    status: 'Success',
    narration: 'IMPS/OUTWARD/ASWANTH KUMAR/ICICI BANK SALEM BRANCH',
    displayParticulars: 'IMPS Transfer / Aswanth Kumar',
    bankName: 'ICICI Bank Ltd',
    branchName: 'Salem Branch, ICICI Bank',
    refNo: 'IMPS-ICIC-02122025-7731',
    withdrawal: 84500.00,
    deposit: null,
    balance: 983829.18,
    category: 'Fund Transfer',
    type: 'debit',
    amountText: '84,500.00'
  },
  {
    id: 'tx-raja-23',
    date: '02/12/2025',
    time: '10:30 AM',
    senderName: 'First Source Solutions Pvt Ltd',
    transferMode: 'NEFT',
    status: 'Success',
    narration: 'NEFT/INWARD/FIRST SOURCE SOLUTIONS PVT LTD/MUMBAI FORT BRANCH/SETTLEMENT DEC 2025',
    displayParticulars: 'NEFT Inward Credit / First Source Solutions Pvt Ltd',
    bankName: 'HSBC',
    branchName: 'Mumbai Fort Branch',
    refNo: 'NEFT-FSS-02122025-2418',
    withdrawal: null,
    deposit: 279400.00,
    balance: 1068329.18,
    category: 'Inward Remittance',
    type: 'credit',
    amountText: '2,79,400.00'
  },
  // Cycle 7: October 2025
  {
    id: 'tx-raja-22',
    date: '20/10/2025',
    time: '01:15 PM',
    senderName: 'Mithun Chakaravarthi',
    transferMode: 'IMPS',
    status: 'Success',
    narration: 'IMPS/OUTWARD/MITHUN CHAKARAVARTHI/HDFC BANK SALEM BRANCH',
    displayParticulars: 'IMPS Transfer / Mithun Chakaravarthi',
    bankName: 'HDFC Bank Ltd',
    branchName: 'Salem Branch, HDFC Bank',
    refNo: 'IMPS-HDFC-20102025-7120',
    withdrawal: 72400.00,
    deposit: null,
    balance: 788929.18,
    category: 'Fund Transfer',
    type: 'debit',
    amountText: '72,400.00'
  },
  {
    id: 'tx-raja-21',
    date: '19/10/2025',
    time: '05:08 PM',
    senderName: 'Aswanth Kumar',
    transferMode: 'IMPS',
    status: 'Success',
    narration: 'IMPS/OUTWARD/ASWANTH KUMAR/ICICI BANK SALEM BRANCH',
    displayParticulars: 'IMPS Transfer / Aswanth Kumar',
    bankName: 'ICICI Bank Ltd',
    branchName: 'Salem Branch, ICICI Bank',
    refNo: 'IMPS-ICIC-19102025-6648',
    withdrawal: 81200.00,
    deposit: null,
    balance: 861329.18,
    category: 'Fund Transfer',
    type: 'debit',
    amountText: '81,200.00'
  },
  {
    id: 'tx-raja-20',
    date: '19/10/2025',
    time: '11:22 AM',
    senderName: 'First Source Solutions Pvt Ltd',
    transferMode: 'NEFT',
    status: 'Success',
    narration: 'NEFT/INWARD/FIRST SOURCE SOLUTIONS PVT LTD/MUMBAI FORT BRANCH/SETTLEMENT OCT 2025',
    displayParticulars: 'NEFT Inward Credit / First Source Solutions Pvt Ltd',
    bankName: 'HSBC',
    branchName: 'Mumbai Fort Branch',
    refNo: 'NEFT-FSS-19102025-2105',
    withdrawal: null,
    deposit: 268750.00,
    balance: 942529.18,
    category: 'Inward Remittance',
    type: 'credit',
    amountText: '2,68,750.00'
  },
  // Cycle 6: September 2025
  {
    id: 'tx-raja-19',
    date: '06/09/2025',
    time: '12:04 PM',
    senderName: 'Mithun Chakaravarthi',
    transferMode: 'IMPS',
    status: 'Success',
    narration: 'IMPS/OUTWARD/MITHUN CHAKARAVARTHI/HDFC BANK SALEM BRANCH',
    displayParticulars: 'IMPS Transfer / Mithun Chakaravarthi',
    bankName: 'HDFC Bank Ltd',
    branchName: 'Salem Branch, HDFC Bank',
    refNo: 'IMPS-HDFC-06092025-6094',
    withdrawal: 76250.50,
    deposit: null,
    balance: 673779.18,
    category: 'Fund Transfer',
    type: 'debit',
    amountText: '76,250.50'
  },
  {
    id: 'tx-raja-18',
    date: '05/09/2025',
    time: '04:40 PM',
    senderName: 'Aswanth Kumar',
    transferMode: 'IMPS',
    status: 'Success',
    narration: 'IMPS/OUTWARD/ASWANTH KUMAR/ICICI BANK SALEM BRANCH',
    displayParticulars: 'IMPS Transfer / Aswanth Kumar',
    bankName: 'ICICI Bank Ltd',
    branchName: 'Salem Branch, ICICI Bank',
    refNo: 'IMPS-ICIC-05092025-5582',
    withdrawal: 88500.00,
    deposit: null,
    balance: 750029.68,
    category: 'Fund Transfer',
    type: 'debit',
    amountText: '88,500.00'
  },
  {
    id: 'tx-raja-17',
    date: '05/09/2025',
    time: '10:55 AM',
    senderName: 'First Source Solutions Pvt Ltd',
    transferMode: 'NEFT',
    status: 'Success',
    narration: 'NEFT/INWARD/FIRST SOURCE SOLUTIONS PVT LTD/MUMBAI FORT BRANCH/SETTLEMENT SEP 2025',
    displayParticulars: 'NEFT Inward Credit / First Source Solutions Pvt Ltd',
    bankName: 'HSBC',
    branchName: 'Mumbai Fort Branch',
    refNo: 'NEFT-FSS-05092025-1844',
    withdrawal: null,
    deposit: 281900.00,
    balance: 838529.68,
    category: 'Inward Remittance',
    type: 'credit',
    amountText: '2,81,900.00'
  },
  // Cycle 5: July 2025
  {
    id: 'tx-raja-16',
    date: '24/07/2025',
    time: '11:32 AM',
    senderName: 'Mithun Chakaravarthi',
    transferMode: 'IMPS',
    status: 'Success',
    narration: 'IMPS/OUTWARD/MITHUN CHAKARAVARTHI/HDFC BANK SALEM BRANCH',
    displayParticulars: 'IMPS Transfer / Mithun Chakaravarthi',
    bankName: 'HDFC Bank Ltd',
    branchName: 'Salem Branch, HDFC Bank',
    refNo: 'IMPS-HDFC-24072025-4918',
    withdrawal: 65400.00,
    deposit: null,
    balance: 556629.68,
    category: 'Fund Transfer',
    type: 'debit',
    amountText: '65,400.00'
  },
  {
    id: 'tx-raja-15',
    date: '23/07/2025',
    time: '03:18 PM',
    senderName: 'Aswanth Kumar',
    transferMode: 'IMPS',
    status: 'Success',
    narration: 'IMPS/OUTWARD/ASWANTH KUMAR/ICICI BANK SALEM BRANCH',
    displayParticulars: 'IMPS Transfer / Aswanth Kumar',
    bankName: 'ICICI Bank Ltd',
    branchName: 'Salem Branch, ICICI Bank',
    refNo: 'IMPS-ICIC-23072025-4412',
    withdrawal: 74820.32,
    deposit: null,
    balance: 622029.68,
    category: 'Fund Transfer',
    type: 'debit',
    amountText: '74,820.32'
  },
  {
    id: 'tx-raja-14',
    date: '23/07/2025',
    time: '11:10 AM',
    senderName: 'First Source Solutions Pvt Ltd',
    transferMode: 'NEFT',
    status: 'Success',
    narration: 'NEFT/INWARD/FIRST SOURCE SOLUTIONS PVT LTD/MUMBAI FORT BRANCH/SETTLEMENT JUL 2025',
    displayParticulars: 'NEFT Inward Credit / First Source Solutions Pvt Ltd',
    bankName: 'HSBC',
    branchName: 'Mumbai Fort Branch',
    refNo: 'NEFT-FSS-23072025-1522',
    withdrawal: null,
    deposit: 244600.00,
    balance: 696850.00,
    category: 'Inward Remittance',
    type: 'credit',
    amountText: '2,44,600.00'
  },
  // Cycle 4: June 2025
  {
    id: 'tx-raja-13',
    date: '09/06/2025',
    time: '12:25 PM',
    senderName: 'Mithun Chakaravarthi',
    transferMode: 'IMPS',
    status: 'Success',
    narration: 'IMPS/OUTWARD/MITHUN CHAKARAVARTHI/HDFC BANK SALEM BRANCH',
    displayParticulars: 'IMPS Transfer / Mithun Chakaravarthi',
    bankName: 'HDFC Bank Ltd',
    branchName: 'Salem Branch, HDFC Bank',
    refNo: 'IMPS-HDFC-09062025-3910',
    withdrawal: 79250.00,
    deposit: null,
    balance: 452250.00,
    category: 'Fund Transfer',
    type: 'debit',
    amountText: '79,250.00'
  },
  {
    id: 'tx-raja-12',
    date: '08/06/2025',
    time: '04:05 PM',
    senderName: 'Aswanth Kumar',
    transferMode: 'IMPS',
    status: 'Success',
    narration: 'IMPS/OUTWARD/ASWANTH KUMAR/ICICI BANK SALEM BRANCH',
    displayParticulars: 'IMPS Transfer / Aswanth Kumar',
    bankName: 'ICICI Bank Ltd',
    branchName: 'Salem Branch, ICICI Bank',
    refNo: 'IMPS-ICIC-08062025-3401',
    withdrawal: 86000.00,
    deposit: null,
    balance: 531500.00,
    category: 'Fund Transfer',
    type: 'debit',
    amountText: '86,000.00'
  },
  {
    id: 'tx-raja-11',
    date: '08/06/2025',
    time: '10:38 AM',
    senderName: 'First Source Solutions Pvt Ltd',
    transferMode: 'NEFT',
    status: 'Success',
    narration: 'NEFT/INWARD/FIRST SOURCE SOLUTIONS PVT LTD/MUMBAI FORT BRANCH/SETTLEMENT JUN 2025',
    displayParticulars: 'NEFT Inward Credit / First Source Solutions Pvt Ltd',
    bankName: 'HSBC',
    branchName: 'Mumbai Fort Branch',
    refNo: 'NEFT-FSS-08062025-1208',
    withdrawal: null,
    deposit: 276200.00,
    balance: 617500.00,
    category: 'Inward Remittance',
    type: 'credit',
    amountText: '2,76,200.00'
  },
  // Cycle 3: April 2025
  {
    id: 'tx-raja-10',
    date: '25/04/2025',
    time: '11:50 AM',
    senderName: 'Mithun Chakaravarthi',
    transferMode: 'IMPS',
    status: 'Success',
    narration: 'IMPS/OUTWARD/MITHUN CHAKARAVARTHI/HDFC BANK SALEM BRANCH',
    displayParticulars: 'IMPS Transfer / Mithun Chakaravarthi',
    bankName: 'HDFC Bank Ltd',
    branchName: 'Salem Branch, HDFC Bank',
    refNo: 'IMPS-HDFC-25042025-2914',
    withdrawal: 71500.00,
    deposit: null,
    balance: 341300.00,
    category: 'Fund Transfer',
    type: 'debit',
    amountText: '71,500.00'
  },
  {
    id: 'tx-raja-09',
    date: '24/04/2025',
    time: '03:45 PM',
    senderName: 'Aswanth Kumar',
    transferMode: 'IMPS',
    status: 'Success',
    narration: 'IMPS/OUTWARD/ASWANTH KUMAR/ICICI BANK SALEM BRANCH',
    displayParticulars: 'IMPS Transfer / Aswanth Kumar',
    bankName: 'ICICI Bank Ltd',
    branchName: 'Salem Branch, ICICI Bank',
    refNo: 'IMPS-ICIC-24042025-2481',
    withdrawal: 78400.00,
    deposit: null,
    balance: 412800.00,
    category: 'Fund Transfer',
    type: 'debit',
    amountText: '78,400.00'
  },
  {
    id: 'tx-raja-08',
    date: '24/04/2025',
    time: '11:15 AM',
    senderName: 'First Source Solutions Pvt Ltd',
    transferMode: 'NEFT',
    status: 'Success',
    narration: 'NEFT/INWARD/FIRST SOURCE SOLUTIONS PVT LTD/MUMBAI FORT BRANCH/SETTLEMENT APR 2025',
    displayParticulars: 'NEFT Inward Credit / First Source Solutions Pvt Ltd',
    bankName: 'HSBC',
    branchName: 'Mumbai Fort Branch',
    refNo: 'NEFT-FSS-24042025-0934',
    withdrawal: null,
    deposit: 254800.00,
    balance: 491200.00,
    category: 'Inward Remittance',
    type: 'credit',
    amountText: '2,54,800.00'
  },
  // Cycle 2: March 2025
  {
    id: 'tx-raja-07',
    date: '12/03/2025',
    time: '01:05 PM',
    senderName: 'Mithun Chakaravarthi',
    transferMode: 'IMPS',
    status: 'Success',
    narration: 'IMPS/OUTWARD/MITHUN CHAKARAVARTHI/HDFC BANK SALEM BRANCH',
    displayParticulars: 'IMPS Transfer / Mithun Chakaravarthi',
    bankName: 'HDFC Bank Ltd',
    branchName: 'Salem Branch, HDFC Bank',
    refNo: 'IMPS-HDFC-12032025-1842',
    withdrawal: 74000.00,
    deposit: null,
    balance: 236400.00,
    category: 'Fund Transfer',
    type: 'debit',
    amountText: '74,000.00'
  },
  {
    id: 'tx-raja-06',
    date: '11/03/2025',
    time: '04:30 PM',
    senderName: 'Aswanth Kumar',
    transferMode: 'IMPS',
    status: 'Success',
    narration: 'IMPS/OUTWARD/ASWANTH KUMAR/ICICI BANK SALEM BRANCH',
    displayParticulars: 'IMPS Transfer / Aswanth Kumar',
    bankName: 'ICICI Bank Ltd',
    branchName: 'Salem Branch, ICICI Bank',
    refNo: 'IMPS-ICIC-11032025-1509',
    withdrawal: 82500.00,
    deposit: null,
    balance: 310400.00,
    category: 'Fund Transfer',
    type: 'debit',
    amountText: '82,500.00'
  },
  {
    id: 'tx-raja-05',
    date: '11/03/2025',
    time: '11:25 AM',
    senderName: 'First Source Solutions Pvt Ltd',
    transferMode: 'NEFT',
    status: 'Success',
    narration: 'NEFT/INWARD/FIRST SOURCE SOLUTIONS PVT LTD/MUMBAI FORT BRANCH/SETTLEMENT MAR 2025',
    displayParticulars: 'NEFT Inward Credit / First Source Solutions Pvt Ltd',
    bankName: 'HSBC',
    branchName: 'Mumbai Fort Branch',
    refNo: 'NEFT-FSS-11032025-0641',
    withdrawal: null,
    deposit: 262400.00,
    balance: 392900.00,
    category: 'Inward Remittance',
    type: 'credit',
    amountText: '2,62,400.00'
  },
  // Cycle 1: January 28, 2025
  {
    id: 'tx-raja-04',
    date: '29/01/2025',
    time: '12:18 PM',
    senderName: 'Mithun Chakaravarthi',
    transferMode: 'IMPS',
    status: 'Success',
    narration: 'IMPS/OUTWARD/MITHUN CHAKARAVARTHI/HDFC BANK SALEM BRANCH',
    displayParticulars: 'IMPS Transfer / Mithun Chakaravarthi',
    bankName: 'HDFC Bank Ltd',
    branchName: 'Salem Branch, HDFC Bank',
    refNo: 'IMPS-HDFC-29012025-1104',
    withdrawal: 68000.00,
    deposit: null,
    balance: 130500.00,
    category: 'Fund Transfer',
    type: 'debit',
    amountText: '68,000.00'
  },
  {
    id: 'tx-raja-03',
    date: '28/01/2025',
    time: '04:12 PM',
    senderName: 'Aswanth Kumar',
    transferMode: 'IMPS',
    status: 'Success',
    narration: 'IMPS/OUTWARD/ASWANTH KUMAR/ICICI BANK SALEM BRANCH',
    displayParticulars: 'IMPS Transfer / Aswanth Kumar',
    bankName: 'ICICI Bank Ltd',
    branchName: 'Salem Branch, ICICI Bank',
    refNo: 'IMPS-ICIC-28012025-0912',
    withdrawal: 75000.00,
    deposit: null,
    balance: 198500.00,
    category: 'Fund Transfer',
    type: 'debit',
    amountText: '75,000.00'
  },
  {
    id: 'tx-raja-02',
    date: '28/01/2025',
    time: '11:40 AM',
    senderName: 'First Source Solutions Pvt Ltd',
    transferMode: 'NEFT',
    status: 'Success',
    narration: 'NEFT/INWARD/FIRST SOURCE SOLUTIONS PVT LTD/MUMBAI FORT BRANCH/SETTLEMENT JAN 2025',
    displayParticulars: 'NEFT Inward Credit / First Source Solutions Pvt Ltd',
    bankName: 'HSBC',
    branchName: 'Mumbai Fort Branch',
    refNo: 'NEFT-FSS-28012025-0318',
    withdrawal: null,
    deposit: 248500.00,
    balance: 273500.00,
    category: 'Inward Remittance',
    type: 'credit',
    amountText: '2,48,500.00'
  },
  // Account Opening: January 9, 2025
  {
    id: 'tx-raja-01',
    date: '09/01/2025',
    time: '10:45 AM',
    senderName: 'Acc Opening Deposit',
    transferMode: 'Cash/Direct Deposit',
    status: 'Success',
    narration: 'Acc Opening Deposit / Cash Deposit',
    displayParticulars: 'Account Opening Deposit',
    bankName: 'HSBC India',
    branchName: 'HSBC Fort Main Branch, Mumbai',
    refNo: 'DEP-09012025-1045',
    withdrawal: null,
    deposit: 25000.00,
    balance: 25000.00,
    category: 'Acc Opening Deposit',
    type: 'credit',
    amountText: '25,000.00'
  }
];

// Payees sourced directly from Raja Gopal's transaction history
export const RAJA_GOPAL_PAYEES: PayeeContact[] = [
  {
    id: 'payee-aswanth-kumar',
    initials: 'AK',
    name: 'Aswanth Kumar',
    bank: 'ICICI Bank Ltd',
    accNumber: '001101548921',
    ifsc: 'ICIC0000084',
    color: '#E30613',
    avatarBg: 'bg-red-50 text-[#E30613]'
  },
  {
    id: 'payee-mithun-chakaravarthi',
    initials: 'MC',
    name: 'Mithun Chakaravarthi',
    bank: 'HDFC Bank Ltd',
    accNumber: '50100394812045',
    ifsc: 'HDFC0000281',
    color: '#2563EB',
    avatarBg: 'bg-blue-50 text-blue-600'
  }
];

// Pre-seeded Payees sourced directly from transaction records (Media / AV Production companies)
export const PEOPLE_CONTACTS: PayeeContact[] = [
  {
    id: 'payee-v3-ent',
    initials: 'V3',
    name: 'V3 Events & Entertainment Pvt Ltd',
    bank: 'HDFC Bank Ltd',
    accNumber: '50200084920194',
    color: '#E30613',
    avatarBg: 'bg-red-50 text-[#E30613]'
  },
  {
    id: 'payee-brightline',
    initials: 'BM',
    name: 'Brightline Media Solutions Pvt Ltd',
    bank: 'ICICI Bank Ltd',
    accNumber: '001105029418',
    color: '#2563EB',
    avatarBg: 'bg-blue-50 text-blue-600'
  },
  {
    id: 'payee-led-wall',
    initials: 'LW',
    name: 'LED Wall Rentals Pvt Ltd',
    bank: 'State Bank of India',
    accNumber: '38192048591',
    color: '#059669',
    avatarBg: 'bg-emerald-50 text-emerald-600'
  },
  {
    id: 'payee-visual-craft',
    initials: 'VC',
    name: 'Visual Craft Studios',
    bank: 'Axis Bank Ltd',
    accNumber: '918020048192041',
    color: '#7C3AED',
    avatarBg: 'bg-purple-50 text-purple-600'
  },
  {
    id: 'payee-sound-light',
    initials: 'SL',
    name: 'Sound & Light Pro Pvt Ltd',
    bank: 'Kotak Mahindra Bank',
    accNumber: '8210948291',
    color: '#D97706',
    avatarBg: 'bg-amber-50 text-amber-600'
  },
  {
    id: 'payee-techmantra',
    initials: 'TM',
    name: 'Techmantra Systems',
    bank: 'HSBC India',
    accNumber: '002849102941',
    color: '#E30613',
    avatarBg: 'bg-red-50 text-[#E30613]'
  },
  {
    id: 'payee-stagebox',
    initials: 'SB',
    name: 'Stagebox India',
    bank: 'Standard Chartered Bank',
    accNumber: '48201948201',
    color: '#0284C7',
    avatarBg: 'bg-sky-50 text-sky-600'
  },
  {
    id: 'payee-pixelstream',
    initials: 'PM',
    name: 'Pixelstream Media',
    bank: 'Yes Bank Ltd',
    accNumber: '0084920194819',
    color: '#9333EA',
    avatarBg: 'bg-fuchsia-50 text-fuchsia-600'
  },
  {
    id: 'payee-creative-hub',
    initials: 'CH',
    name: 'Creative Hub Solutions',
    bank: 'Bank of Baroda',
    accNumber: '29480100029481',
    color: '#EA580C',
    avatarBg: 'bg-orange-50 text-orange-600'
  },
  {
    id: 'payee-eventpro',
    initials: 'EP',
    name: 'EventPro Logistics India',
    bank: 'Punjab National Bank',
    accNumber: '0184002100049281',
    color: '#4B5563',
    avatarBg: 'bg-slate-100 text-slate-700'
  },
  {
    id: 'payee-truss-rigging',
    initials: 'TR',
    name: 'Truss & Rigging Systems Pvt Ltd',
    bank: 'IndusInd Bank',
    accNumber: '100084920194',
    color: '#0D9488',
    avatarBg: 'bg-teal-50 text-teal-600'
  },
  {
    id: 'payee-audiokraft',
    initials: 'AK',
    name: 'AudioKraft Solutions',
    bank: 'Federal Bank',
    accNumber: '14820100492819',
    color: '#6366F1',
    avatarBg: 'bg-indigo-50 text-indigo-600'
  }
];

export const ELECTRICITY_BILLERS: ElectricityBiller[] = [
  { id: 'el-1', name: 'Adani Electricity Mumbai Ltd', state: 'Maharashtra', code: 'AEML', iconBg: 'bg-blue-600' },
  { id: 'el-2', name: 'Assam Power Distribution (APDCL)', state: 'Assam', code: 'APDCL', iconBg: 'bg-green-600' },
  { id: 'el-3', name: 'BESCOM - Bengaluru Electricity Supply', state: 'Karnataka', code: 'BESCOM', iconBg: 'bg-orange-600' },
  { id: 'el-4', name: 'CESC Kolkata Electricity Supply', state: 'West Bengal', code: 'CESC', iconBg: 'bg-red-600' },
  { id: 'el-5', name: 'Tata Power - Delhi Distribution Ltd', state: 'Delhi NCR', code: 'TPDDL', iconBg: 'bg-sky-600' },
  { id: 'el-6', name: 'Torrent Power - Surat & Ahmedabad', state: 'Gujarat', code: 'TPL', iconBg: 'bg-teal-600' },
  { id: 'el-7', name: 'TANGEDCO - Tamil Nadu Generation', state: 'Tamil Nadu', code: 'TNEB', iconBg: 'bg-amber-600' },
  { id: 'el-8', name: 'PSPCL - Punjab State Power Corp', state: 'Punjab', code: 'PSPCL', iconBg: 'bg-yellow-700' },
  { id: 'el-9', name: 'UPPCL (Urban) - Uttar Pradesh Power', state: 'Uttar Pradesh', code: 'UPPCL', iconBg: 'bg-blue-700' },
  { id: 'el-10', name: 'DHBVN - Dakshin Haryana Bijli Vitran', state: 'Haryana', code: 'DHBVN', iconBg: 'bg-indigo-600' },
];

export const LINKED_ELECTRICITY_ACCOUNT = {
  accountName: 'Sanskar Tower 1405',
  billerName: 'Torrent Power - Ahmedabad',
  consumerNo: '8392019482',
  dueDate: '12 Oct 2026',
  amount: 15000.00,
  billNumber: 'TP-MUM-2026-98124'
};

export const INTERNATIONAL_PAYEES = [
  { id: 'ip-1', name: 'P**** T*** SMITH', bank: 'Barclays Bank UK', iban: 'GB82 BARC 2004 0149 8812 01', currency: 'GBP', country: 'United Kingdom' },
  { id: 'ip-2', name: 'Alexander Von Keller', bank: 'Deutsche Bank AG', iban: 'DE89 3704 0044 0532 0130 00', currency: 'EUR', country: 'Germany' },
  { id: 'ip-3', name: 'Marcus Sterling LLC', bank: 'JPMorgan Chase US', iban: 'US33 CHAS 0210 0002 1892 44', currency: 'USD', country: 'United States' },
  { id: 'ip-4', name: 'Dubai Global Logistics FZE', bank: 'Emirates NBD', iban: 'AE07 0260 0012 3456 7890 12', currency: 'AED', country: 'United Arab Emirates' },
];

export const EXCHANGE_RATES = [
  { pair: 'USD / INR', rate: '84.12', change: '+0.15%' },
  { pair: 'GBP / INR', rate: '109.85', change: '-0.08%' },
  { pair: 'EUR / INR', rate: '92.30', change: '+0.22%' },
  { pair: 'AED / INR', rate: '22.90', change: '0.00%' },
];
