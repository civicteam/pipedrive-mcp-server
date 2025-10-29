/**
 * Validation utilities for write operations
 * Provides basic validation for required fields, types, and enums
 * Complex business logic validation is delegated to the Pipedrive API
 */

export interface ValidationError {
  field: string;
  message: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}

/**
 * Validates that required fields are present in the data
 * @param data The data object to validate
 * @param requiredFields Array of field names that must be present
 * @returns ValidationResult with any errors found
 */
export function validateRequired(
  data: any,
  requiredFields: string[]
): ValidationResult {
  const errors: ValidationError[] = [];

  for (const field of requiredFields) {
    const value = data[field];
    if (value === undefined || value === null || value === '') {
      errors.push({
        field,
        message: `Field '${field}' is required but was not provided`,
      });
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Validates that fields have the correct type
 * @param data The data object to validate
 * @param typeRules Object mapping field names to expected types
 * @returns ValidationResult with any type errors found
 */
export function validateType(
  data: any,
  typeRules: Record<string, 'string' | 'number' | 'boolean' | 'object' | 'array'>
): ValidationResult {
  const errors: ValidationError[] = [];

  for (const [field, expectedType] of Object.entries(typeRules)) {
    const value = data[field];

    // Skip validation if field is not present (use validateRequired for required fields)
    if (value === undefined || value === null) {
      continue;
    }

    let actualType: string;
    if (Array.isArray(value)) {
      actualType = 'array';
    } else {
      actualType = typeof value;
    }

    if (actualType !== expectedType) {
      errors.push({
        field,
        message: `Field '${field}' must be of type '${expectedType}' but got '${actualType}'`,
      });
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Validates that field values are within allowed enum values
 * @param data The data object to validate
 * @param enumRules Object mapping field names to arrays of allowed values
 * @returns ValidationResult with any enum validation errors
 */
export function validateEnum(
  data: any,
  enumRules: Record<string, any[]>
): ValidationResult {
  const errors: ValidationError[] = [];

  for (const [field, allowedValues] of Object.entries(enumRules)) {
    const value = data[field];

    // Skip validation if field is not present
    if (value === undefined || value === null) {
      continue;
    }

    if (!allowedValues.includes(value)) {
      errors.push({
        field,
        message: `Field '${field}' must be one of [${allowedValues.join(', ')}] but got '${value}'`,
      });
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Combines multiple validation results
 * @param results Array of ValidationResult objects
 * @returns Combined ValidationResult
 */
export function combineValidationResults(
  results: ValidationResult[]
): ValidationResult {
  const allErrors: ValidationError[] = [];

  for (const result of results) {
    allErrors.push(...result.errors);
  }

  return {
    isValid: allErrors.length === 0,
    errors: allErrors,
  };
}

/**
 * Formats validation errors into a user-friendly error message
 * @param result ValidationResult to format
 * @returns Formatted error message string
 */
export function formatValidationErrors(result: ValidationResult): string {
  if (result.isValid) {
    return '';
  }

  const errorMessages = result.errors.map(
    (err) => `  - ${err.field}: ${err.message}`
  );

  return `Validation failed:\n${errorMessages.join('\n')}`;
}

/**
 * Validates and returns formatted error message if validation fails
 * @param data The data to validate
 * @param requiredFields Required field names
 * @param typeRules Optional type validation rules
 * @param enumRules Optional enum validation rules
 * @returns Error message string or null if validation passes
 */
export function validate(
  data: any,
  requiredFields: string[] = [],
  typeRules: Record<string, 'string' | 'number' | 'boolean' | 'object' | 'array'> = {},
  enumRules: Record<string, any[]> = {}
): string | null {
  const results: ValidationResult[] = [];

  if (requiredFields.length > 0) {
    results.push(validateRequired(data, requiredFields));
  }

  if (Object.keys(typeRules).length > 0) {
    results.push(validateType(data, typeRules));
  }

  if (Object.keys(enumRules).length > 0) {
    results.push(validateEnum(data, enumRules));
  }

  const combined = combineValidationResults(results);

  if (!combined.isValid) {
    return formatValidationErrors(combined);
  }

  return null;
}
