describe('Date Utils', () => {
  it('should format date to Brazilian format', () => {
    const formatDateBR = (date: Date): string => {
      return date.toLocaleDateString('pt-BR');
    };

    const testDate = new Date(2023, 11, 25);
    const formatted = formatDateBR(testDate);
    expect(formatted).toContain('25');
    expect(formatted).toContain('12');
    expect(formatted).toContain('2023');
  });

  it('should format datetime to Brazilian format', () => {
    const formatDateTimeBR = (date: Date): string => {
      return date.toLocaleString('pt-BR');
    };

    const testDate = new Date('2023-12-25T10:30:00');
    const formatted = formatDateTimeBR(testDate);
    expect(formatted).toContain('25/12/2023');
    expect(formatted).toContain('10:30');
  });

  it('should get current timestamp', () => {
    const getCurrentTimestamp = (): number => {
      return Date.now();
    };

    const timestamp = getCurrentTimestamp();
    expect(typeof timestamp).toBe('number');
    expect(timestamp).toBeGreaterThan(0);
  });

  it('should add days to date', () => {
    const addDays = (date: Date, days: number): Date => {
      const result = new Date(date);
      result.setDate(result.getDate() + days);
      return result;
    };

    const baseDate = new Date(2023, 0, 1);
    const futureDate = addDays(baseDate, 10);
    expect(futureDate.getDate()).toBe(11);
  });

  it('should subtract days from date', () => {
    const subtractDays = (date: Date, days: number): Date => {
      const result = new Date(date);
      result.setDate(result.getDate() - days);
      return result;
    };

    const baseDate = new Date(2023, 0, 15);
    const pastDate = subtractDays(baseDate, 5);
    expect(pastDate.getDate()).toBe(10);
  });

  it('should check if date is today', () => {
    const isToday = (date: Date): boolean => {
      const today = new Date();
      return date.toDateString() === today.toDateString();
    };

    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    expect(isToday(today)).toBeTruthy();
    expect(isToday(yesterday)).toBeFalsy();
  });

  it('should get days between dates', () => {
    const daysBetween = (date1: Date, date2: Date): number => {
      const timeDiff = Math.abs(date2.getTime() - date1.getTime());
      return Math.ceil(timeDiff / (1000 * 3600 * 24));
    };

    const date1 = new Date('2023-01-01');
    const date2 = new Date('2023-01-11');
    expect(daysBetween(date1, date2)).toBe(10);
  });

  it('should check if date is weekend', () => {
    const isWeekend = (date: Date): boolean => {
      const day = date.getDay();
      return day === 0 || day === 6; // Sunday or Saturday
    };

    const sunday = new Date(2023, 0, 1);
    const monday = new Date(2023, 0, 2);
    const saturday = new Date(2023, 0, 7);

    expect(isWeekend(sunday)).toBeTruthy();
    expect(isWeekend(saturday)).toBeTruthy();
    expect(isWeekend(monday)).toBeFalsy();
  });

  it('should get month name in Portuguese', () => {
    const getMonthNamePT = (monthIndex: number): string => {
      const months = [
        'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
        'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
      ];
      return months[monthIndex];
    };

    expect(getMonthNamePT(0)).toBe('Janeiro');
    expect(getMonthNamePT(11)).toBe('Dezembro');
    expect(getMonthNamePT(5)).toBe('Junho');
  });

  it('should validate date range', () => {
    const isDateInRange = (date: Date, startDate: Date, endDate: Date): boolean => {
      return date >= startDate && date <= endDate;
    };

    const testDate = new Date('2023-06-15');
    const startDate = new Date('2023-01-01');
    const endDate = new Date('2023-12-31');
    const outsideDate = new Date('2024-01-01');

    expect(isDateInRange(testDate, startDate, endDate)).toBeTruthy();
    expect(isDateInRange(outsideDate, startDate, endDate)).toBeFalsy();
  });
});