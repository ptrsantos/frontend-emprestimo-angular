describe('Currency Utils', () => {
  it('should format currency to Brazilian format', () => {
    const formatCurrency = (value: number): string => {
      return 'R$ ' + value.toLocaleString('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });
    };

    expect(formatCurrency(1234.56)).toBe('R$ 1.234,56');
    expect(formatCurrency(100)).toBe('R$ 100,00');
    expect(formatCurrency(0.99)).toBe('R$ 0,99');
  });

  it('should format percentage', () => {
    const formatPercentage = (value: number): string => {
      return (value * 100).toFixed(2).replace('.', ',') + '%';
    };

    expect(formatPercentage(0.05)).toBe('5,00%');
    expect(formatPercentage(0.1234)).toBe('12,34%');
    expect(formatPercentage(0.001)).toBe('0,10%');
  });

  it('should parse currency string', () => {
    const parseCurrency = (value: string): number => {
      const cleanValue = value.replace(/[^\d,]/g, '').replace(',', '.');
      return parseFloat(cleanValue) || 0;
    };

    expect(parseCurrency('R$ 1.234,56')).toBe(1234.56);
    expect(parseCurrency('1.000,00')).toBe(1000);
    expect(parseCurrency('abc')).toBe(0);
  });

  it('should validate currency input', () => {
    const isValidCurrency = (value: string): boolean => {
      const regex = /^\d{1,3}(\.\d{3})*,\d{2}$/;
      return regex.test(value);
    };

    expect(isValidCurrency('1.234,56')).toBeTruthy();
    expect(isValidCurrency('100,00')).toBeTruthy();
    expect(isValidCurrency('1234.56')).toBeFalsy();
    expect(isValidCurrency('abc')).toBeFalsy();
  });

  it('should calculate loan payment', () => {
    const calculatePayment = (principal: number, rate: number, periods: number): number => {
      if (rate === 0) return principal / periods;
      const monthlyRate = rate / 100;
      return principal * (monthlyRate * Math.pow(1 + monthlyRate, periods)) / 
             (Math.pow(1 + monthlyRate, periods) - 1);
    };

    const payment = calculatePayment(10000, 1.5, 12);
    expect(payment).toBeCloseTo(916.8, 1);
  });

  it('should format number with thousands separator', () => {
    const formatNumber = (value: number): string => {
      return value.toLocaleString('pt-BR');
    };

    expect(formatNumber(1234567)).toBe('1.234.567');
    expect(formatNumber(1000)).toBe('1.000');
    expect(formatNumber(123)).toBe('123');
  });

  it('should convert percentage to decimal', () => {
    const percentToDecimal = (percent: number): number => {
      return percent / 100;
    };

    expect(percentToDecimal(5)).toBe(0.05);
    expect(percentToDecimal(12.5)).toBe(0.125);
    expect(percentToDecimal(0)).toBe(0);
  });

  it('should convert decimal to percentage', () => {
    const decimalToPercent = (decimal: number): number => {
      return decimal * 100;
    };

    expect(decimalToPercent(0.05)).toBe(5);
    expect(decimalToPercent(0.125)).toBe(12.5);
    expect(decimalToPercent(0)).toBe(0);
  });

  it('should round to two decimal places', () => {
    const roundToTwo = (value: number): number => {
      return Math.round(value * 100) / 100;
    };

    expect(roundToTwo(1.234567)).toBe(1.23);
    expect(roundToTwo(1.236)).toBe(1.24);
    expect(roundToTwo(1)).toBe(1);
  });

  it('should validate positive number', () => {
    const isPositiveNumber = (value: number): boolean => {
      return value > 0 && !isNaN(value) && isFinite(value);
    };

    expect(isPositiveNumber(1)).toBeTruthy();
    expect(isPositiveNumber(0.1)).toBeTruthy();
    expect(isPositiveNumber(0)).toBeFalsy();
    expect(isPositiveNumber(-1)).toBeFalsy();
    expect(isPositiveNumber(NaN)).toBeFalsy();
  });
});