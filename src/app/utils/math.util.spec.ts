describe('Math Utils', () => {
  it('should calculate compound interest', () => {
    const calculateCompoundInterest = (principal: number, rate: number, time: number): number => {
      return principal * Math.pow(1 + rate, time);
    };

    expect(calculateCompoundInterest(1000, 0.05, 2)).toBeCloseTo(1102.5, 1);
    expect(calculateCompoundInterest(5000, 0.1, 1)).toBe(5500);
    expect(calculateCompoundInterest(1000, 0, 5)).toBe(1000);
  });

  it('should calculate simple interest', () => {
    const calculateSimpleInterest = (principal: number, rate: number, time: number): number => {
      return principal * rate * time;
    };

    expect(calculateSimpleInterest(1000, 0.05, 2)).toBe(100);
    expect(calculateSimpleInterest(5000, 0.1, 1)).toBe(500);
    expect(calculateSimpleInterest(1000, 0, 5)).toBe(0);
  });

  it('should calculate monthly payment', () => {
    const calculateMonthlyPayment = (principal: number, monthlyRate: number, months: number): number => {
      if (monthlyRate === 0) return principal / months;
      return principal * (monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    };

    const payment = calculateMonthlyPayment(10000, 0.015, 12);
    expect(payment).toBeCloseTo(916.8, 1);
  });

  it('should calculate total interest', () => {
    const calculateTotalInterest = (monthlyPayment: number, months: number, principal: number): number => {
      return (monthlyPayment * months) - principal;
    };

    expect(calculateTotalInterest(931.5, 12, 10000)).toBeCloseTo(1178, 0);
    expect(calculateTotalInterest(500, 24, 10000)).toBe(2000);
  });

  it('should calculate amortization schedule', () => {
    const calculateAmortization = (principal: number, monthlyRate: number, months: number) => {
      const monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
      let balance = principal;
      const schedule = [];

      for (let month = 1; month <= months; month++) {
        const interestPayment = balance * monthlyRate;
        const principalPayment = monthlyPayment - interestPayment;
        balance -= principalPayment;

        schedule.push({
          month,
          payment: monthlyPayment,
          interest: interestPayment,
          principal: principalPayment,
          balance: Math.max(0, balance)
        });
      }

      return schedule;
    };

    const schedule = calculateAmortization(1000, 0.01, 3);
    expect(schedule.length).toBe(3);
    expect(schedule[0].month).toBe(1);
    expect(schedule[2].balance).toBeCloseTo(0, 1);
  });

  it('should calculate percentage of total', () => {
    const calculatePercentage = (part: number, total: number): number => {
      return total === 0 ? 0 : (part / total) * 100;
    };

    expect(calculatePercentage(25, 100)).toBe(25);
    expect(calculatePercentage(1, 3)).toBeCloseTo(33.33, 2);
    expect(calculatePercentage(0, 100)).toBe(0);
    expect(calculatePercentage(50, 0)).toBe(0);
  });

  it('should calculate average', () => {
    const calculateAverage = (numbers: number[]): number => {
      return numbers.length === 0 ? 0 : numbers.reduce((sum, num) => sum + num, 0) / numbers.length;
    };

    expect(calculateAverage([1, 2, 3, 4, 5])).toBe(3);
    expect(calculateAverage([10, 20])).toBe(15);
    expect(calculateAverage([])).toBe(0);
    expect(calculateAverage([100])).toBe(100);
  });

  it('should find maximum value', () => {
    const findMax = (numbers: number[]): number => {
      return numbers.length === 0 ? 0 : Math.max(...numbers);
    };

    expect(findMax([1, 5, 3, 9, 2])).toBe(9);
    expect(findMax([100])).toBe(100);
    expect(findMax([])).toBe(0);
    expect(findMax([-1, -5, -2])).toBe(-1);
  });

  it('should find minimum value', () => {
    const findMin = (numbers: number[]): number => {
      return numbers.length === 0 ? 0 : Math.min(...numbers);
    };

    expect(findMin([1, 5, 3, 9, 2])).toBe(1);
    expect(findMin([100])).toBe(100);
    expect(findMin([])).toBe(0);
    expect(findMin([-1, -5, -2])).toBe(-5);
  });

  it('should calculate sum', () => {
    const calculateSum = (numbers: number[]): number => {
      return numbers.reduce((sum, num) => sum + num, 0);
    };

    expect(calculateSum([1, 2, 3, 4, 5])).toBe(15);
    expect(calculateSum([10, -5])).toBe(5);
    expect(calculateSum([])).toBe(0);
    expect(calculateSum([100])).toBe(100);
  });
});