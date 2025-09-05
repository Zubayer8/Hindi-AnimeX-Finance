export interface CompoundInterestParams {
  principal: number;
  rate: number; // Annual interest rate in percent
  timesCompounded: number; // Number of times interest is compounded per year
  years: number;
}

export interface CompoundInterestResult {
  totalAmount: number;
  totalInterest: number;
}

export const calculateCompoundInterest = ({
  principal,
  rate,
  timesCompounded,
  years,
}: CompoundInterestParams): CompoundInterestResult => {
  const rateDecimal = rate / 100;
  const totalAmount = principal * Math.pow(1 + rateDecimal / timesCompounded, timesCompounded * years);
  const totalInterest = totalAmount - principal;
  return {
    totalAmount: parseFloat(totalAmount.toFixed(2)),
    totalInterest: parseFloat(totalInterest.toFixed(2)),
  };
};

export interface SipParams {
  monthlyInvestment: number;
  rate: number; // Annual interest rate in percent
  years: number;
}

export interface SipResult {
  totalInvestment: number;
  totalValue: number;
  estimatedReturns: number;
}

export const calculateSip = ({ monthlyInvestment, rate, years }: SipParams): SipResult => {
  const monthlyRate = rate / 100 / 12;
  const months = years * 12;
  const totalValue = monthlyInvestment * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
  const totalInvestment = monthlyInvestment * months;
  const estimatedReturns = totalValue - totalInvestment;
  return {
    totalInvestment: parseFloat(totalInvestment.toFixed(2)),
    totalValue: parseFloat(totalValue.toFixed(2)),
    estimatedReturns: parseFloat(estimatedReturns.toFixed(2)),
  };
};

export interface EmiParams {
  principal: number;
  rate: number; // Annual interest rate in percent
  years: number;
}

export interface EmiResult {
  monthlyEmi: number;
  totalPayable: number;
  totalInterest: number;
}

export const calculateEmi = ({ principal, rate, years }: EmiParams): EmiResult => {
  const monthlyRate = rate / 100 / 12;
  const months = years * 12;
  const monthlyEmi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
  const totalPayable = monthlyEmi * months;
  const totalInterest = totalPayable - principal;
  return {
    monthlyEmi: parseFloat(monthlyEmi.toFixed(2)),
    totalPayable: parseFloat(totalPayable.toFixed(2)),
    totalInterest: parseFloat(totalInterest.toFixed(2)),
  };
};

export interface CryptoPlParams {
  investment: number;
  finalValue: number;
}

export interface CryptoPlResult {
  profitLoss: number;
  percentageChange: number;
}

export const calculateCryptoPl = ({ investment, finalValue }: CryptoPlParams): CryptoPlResult => {
  const profitLoss = finalValue - investment;
  const percentageChange = (profitLoss / investment) * 100;
  return {
    profitLoss: parseFloat(profitLoss.toFixed(2)),
    percentageChange: parseFloat(percentageChange.toFixed(2)),
  };
};
