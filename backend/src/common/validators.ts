import {
  registerDecorator,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
  ValidationArguments,
} from 'class-validator';

@ValidatorConstraint({ name: 'personName', async: false })
export class PersonNameConstraint implements ValidatorConstraintInterface {
  validate(value: string) {
    if (typeof value !== 'string') return false;
    const len = value.trim().length;
    return len >= 20 && len <= 60;
  }

  defaultMessage() {
    return 'Name must be between 20 and 60 characters';
  }
}

export function IsPersonName(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName,
      options: validationOptions,
      constraints: [],
      validator: PersonNameConstraint,
    });
  };
}

@ValidatorConstraint({ name: 'strongPassword', async: false })
export class StrongPasswordConstraint implements ValidatorConstraintInterface {
  validate(value: string) {
    if (typeof value !== 'string') return false;
    if (value.length < 8 || value.length > 16) return false;
    if (!/[A-Z]/.test(value)) return false;
    if (!/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(value)) return false;
    return true;
  }

  defaultMessage() {
    return 'Password must be 8-16 chars with one uppercase letter and one special character';
  }
}

export function IsStrongPassword(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName,
      options: validationOptions,
      constraints: [],
      validator: StrongPasswordConstraint,
    });
  };
}

@ValidatorConstraint({ name: 'ratingValue', async: false })
export class RatingValueConstraint implements ValidatorConstraintInterface {
  validate(value: number) {
    return Number.isInteger(value) && value >= 1 && value <= 5;
  }

  defaultMessage() {
    return 'Rating must be between 1 and 5';
  }
}

export function IsRatingValue(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName,
      options: validationOptions,
      constraints: [],
      validator: RatingValueConstraint,
    });
  };
}
