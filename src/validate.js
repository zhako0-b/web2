function getRules() {
  const maxYear = new Date().getFullYear();
  return {
    title: {
      required: true,
      isValid: (v) => typeof v === 'string' && v.trim().length > 0,
      message: 'title must be a non-empty string',
    },
    author: {
      required: true,
      isValid: (v) => typeof v === 'string' && v.trim().length > 0,
      message: 'author must be a non-empty string',
    },
    year: {
      required: true,
      isValid: (v) => Number.isInteger(v) && v >= 1450 && v <= maxYear,
      message: `year must be an integer between 1450 and ${maxYear}`,
    },
    isRead: {
      required: false,
      isValid: (v) => typeof v === 'boolean',
      message: 'isRead must be a boolean',
    },
  };
}

function validate(body, partial) {
  const errors = [];
  const data = {};

  for (const [field, rule] of Object.entries(getRules())) {
    if (!Object.hasOwn(body, field)) {
      if (rule.required && !partial) errors.push(`${field} is required`);
      continue;
    }
    if (rule.isValid(body[field])) {
      data[field] = typeof body[field] === 'string' ? body[field].trim() : body[field];
    } else {
      errors.push(rule.message);
    }
  }

  return { errors, data };
}

const validateFull = (body) => validate(body, false);
const validatePartial = (body) => validate(body, true);

module.exports = { validateFull, validatePartial };