import { describe, it, expect } from 'vitest';
import {
  calculateCompoundInterest,
  calculateSip,
  calculateEmi,
  calculateCryptoPl,
} from '../lib/calculators';

describe('Financial Calculators Logic', () => {
  describe('calculateCompoundInterest', () => {
    it('should calculate compound interest correctly', () => {
      const result = calculateCompoundInterest({
        principal: 1000,
        rate: 5,
        timesCompounded: 12,
        years: 10,
      });
      expect(result.totalAmount).toBeCloseTo(1647.01);
      expect(result.totalInterest).toBeCloseTo(647.01);
    });
  });

  describe('calculateSip', () => {
    it('should calculate SIP returns correctly', () => {
      const result = calculateSip({
        monthlyInvestment: 500,
        rate: 12,
        years: 5,
      });
      expect(result.totalInvestment).toBe(30000);
      expect(result.totalValue).toBeCloseTo(41243.38);
      expect(result.estimatedReturns).toBeCloseTo(11243.38);
    });
  });

  describe('calculateEmi', () => {
    it('should calculate loan EMI correctly', () => {
      const result = calculateEmi({
        principal: 100000,
        rate: 8,
        years: 5,
      });
      expect(result.monthlyEmi).toBeCloseTo(2027.64);
      expect(result.totalPayable).toBeCloseTo(121658.4);
      expect(result.totalInterest).toBeCloseTo(21658.4);
    });
  });

  describe('calculateCryptoPl', () => {
    it('should calculate crypto profit correctly', () => {
      const result = calculateCryptoPl({
        investment: 100,
        finalValue: 150,
      });
      expect(result.profitLoss).toBe(50);
      expect(result.percentageChange).toBe(50);
    });

    it('should calculate crypto loss correctly', () => {
      const result = calculateCryptoPl({
        investment: 100,
        finalValue: 75,
      });
      expect(result.profitLoss).toBe(-25);
      expect(result.percentageChange).toBe(-25);
    });
  });
});
