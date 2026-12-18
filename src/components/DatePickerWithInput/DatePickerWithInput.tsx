import React, { type ComponentProps, useState } from 'react';
import { Input } from '@grafana/ui';
import { DatePicker } from '../DatePicker/DatePicker';
import { getStyles } from './styles';
import { cx } from '@emotion/css';

/**
 * @deprecated Use `DatePickerWithInput` from `@grafana/ui` instead. Note that `@grafana/ui`'s `DatePickerWithInput` can pass a string to `onChange` and leaves an empty value empty.
 */
export const formatDate = (date: Date) => date.toISOString().split('T')[0];

/**
 * @deprecated Use `DatePickerWithInputProps` from `@grafana/ui` instead. Note that `@grafana/ui`'s `DatePickerWithInput` can pass a string to `onChange` and leaves an empty value empty.
 */
export interface DatePickerWithInputProps extends Omit<ComponentProps<typeof Input>, 'ref' | 'value' | 'onChange'> {
  value?: Date;
  onChange: (value: Date) => void;
}

/**
 * @deprecated Use `DatePickerWithInput` from `@grafana/ui` instead. Note that `@grafana/ui`'s `DatePickerWithInput` can pass a string to `onChange` and leaves an empty value empty.
 */
export const DatePickerWithInput = (props: DatePickerWithInputProps) => {
  const { value, onChange, className, ...rest } = props;
  const [open, setOpen] = useState(false);
  const styles = getStyles();

  return (
    <>
      <Input
        type="date"
        placeholder="Date"
        value={formatDate(value || new Date())}
        onClick={() => setOpen(true)}
        onChange={() => {}}
        className={cx(styles.input, className)}
        {...rest}
      />
      <DatePicker isOpen={open} value={value} onChange={(ev: any) => onChange(ev)} onClose={() => setOpen(false)} />
    </>
  );
};
