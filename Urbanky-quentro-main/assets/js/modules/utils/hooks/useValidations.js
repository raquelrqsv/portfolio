let fieldName = '';

export function validateFields(fields, validadions) {
  const validate = {};

  for (let field in fields) {
    const values = {};

    values.name = field;
    values.valid = validadions[field](fields[field]).valid;
    values.text = validadions[field](fields[field]).text;
    validate[field] = values;
  }

  return (() => {
    for (let field in validate)
      if (!validate[field].valid)
        return validate[field];

    return { name: '', valid: true, text: '' };
  })();
}

export function showError(fields, validate) {
  const { name, text, valid } = validate;

  
  if (!valid) {
    fieldName = name;
    fields[name].setCustomValidity(text);
  }

  if (name) {
    fields[fieldName].onblur = _ => fields[fieldName].setCustomValidity('');
    fields[fieldName].onchange = _ => fields[fieldName].setCustomValidity('');
  }
}