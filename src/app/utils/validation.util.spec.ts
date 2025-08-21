describe('Validation Utils', () => {
  it('should validate required field', () => {
    const isRequired = (value: any): boolean => {
      return value !== null && value !== undefined && value !== '';
    };

    expect(isRequired('test')).toBeTruthy();
    expect(isRequired(0)).toBeTruthy();
    expect(isRequired(false)).toBeTruthy();
    expect(isRequired('')).toBeFalsy();
    expect(isRequired(null)).toBeFalsy();
    expect(isRequired(undefined)).toBeFalsy();
  });

  it('should validate minimum length', () => {
    const hasMinLength = (value: string, minLength: number): boolean => {
      return Boolean(value && value.length >= minLength);
    };

    expect(hasMinLength('test', 3)).toBeTruthy();
    expect(hasMinLength('test', 4)).toBeTruthy();
    expect(hasMinLength('test', 5)).toBeFalsy();
    expect(hasMinLength('', 1)).toBeFalsy();
  });

  it('should validate maximum length', () => {
    const hasMaxLength = (value: string, maxLength: number): boolean => {
      return Boolean(!value || value.length <= maxLength);
    };

    expect(hasMaxLength('test', 5)).toBeTruthy();
    expect(hasMaxLength('test', 4)).toBeTruthy();
    expect(hasMaxLength('test', 3)).toBeFalsy();
    expect(hasMaxLength('', 0)).toBeTruthy();
  });

  it('should validate minimum value', () => {
    const hasMinValue = (value: number, min: number): boolean => {
      return value >= min;
    };

    expect(hasMinValue(5, 3)).toBeTruthy();
    expect(hasMinValue(3, 3)).toBeTruthy();
    expect(hasMinValue(2, 3)).toBeFalsy();
  });

  it('should validate maximum value', () => {
    const hasMaxValue = (value: number, max: number): boolean => {
      return value <= max;
    };

    expect(hasMaxValue(3, 5)).toBeTruthy();
    expect(hasMaxValue(5, 5)).toBeTruthy();
    expect(hasMaxValue(6, 5)).toBeFalsy();
  });

  it('should validate email format', () => {
    const isValidEmail = (email: string): boolean => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(email);
    };

    expect(isValidEmail('test@example.com')).toBeTruthy();
    expect(isValidEmail('user.name@domain.co.uk')).toBeTruthy();
    expect(isValidEmail('invalid.email')).toBeFalsy();
    expect(isValidEmail('@domain.com')).toBeFalsy();
    expect(isValidEmail('test@')).toBeFalsy();
  });

  it('should validate numeric input', () => {
    const isNumeric = (value: string): boolean => {
      return !isNaN(Number(value)) && !isNaN(parseFloat(value));
    };

    expect(isNumeric('123')).toBeTruthy();
    expect(isNumeric('123.45')).toBeTruthy();
    expect(isNumeric('-123')).toBeTruthy();
    expect(isNumeric('abc')).toBeFalsy();
    expect(isNumeric('')).toBeFalsy();
  });

  it('should validate phone number', () => {
    const isValidPhone = (phone: string): boolean => {
      const phoneRegex = /^\(\d{2}\)\s\d{4,5}-\d{4}$/;
      return phoneRegex.test(phone);
    };

    expect(isValidPhone('(11) 1234-5678')).toBeTruthy();
    expect(isValidPhone('(11) 91234-5678')).toBeTruthy();
    expect(isValidPhone('11 1234-5678')).toBeFalsy();
    expect(isValidPhone('(11) 123-456')).toBeFalsy();
  });

  it('should validate CPF format', () => {
    const isValidCPFFormat = (cpf: string): boolean => {
      const cpfRegex = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;
      return cpfRegex.test(cpf);
    };

    expect(isValidCPFFormat('123.456.789-00')).toBeTruthy();
    expect(isValidCPFFormat('12345678900')).toBeFalsy();
    expect(isValidCPFFormat('123.456.789')).toBeFalsy();
  });

  it('should validate date format', () => {
    const isValidDateFormat = (date: string): boolean => {
      const dateRegex = /^\d{2}\/\d{2}\/\d{4}$/;
      return dateRegex.test(date);
    };

    expect(isValidDateFormat('01/01/2023')).toBeTruthy();
    expect(isValidDateFormat('31/12/2023')).toBeTruthy();
    expect(isValidDateFormat('2023-01-01')).toBeFalsy();
    expect(isValidDateFormat('1/1/23')).toBeFalsy();
  });
});