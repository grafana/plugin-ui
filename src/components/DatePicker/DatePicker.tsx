import React, { memo } from 'react';
import { css } from '@emotion/css';
import { DatePicker as GrafanaUIDatePicker, type DatePickerProps } from '@grafana/ui';

export type { DatePickerProps };

/**
 * Grafana UI's `DatePicker` draws the popup background, border and shadow on its wrapper, which is a
 * block in normal flow, so the popup stretches to the container width and pushes content below it down.
 * The local `DatePicker` this replaces drew them on the calendar itself, which was `position: fixed` and
 * 268px wide. This wrapper takes the popup out of flow and shrinks it to the calendar again.
 */
const popupStyles = css({
  display: 'contents',
  '[data-testid="date-picker"]': {
    position: 'fixed',
    width: 'fit-content',
  },
});

export const DatePicker = memo<DatePickerProps>((props) => (
  <div className={popupStyles}>
    <GrafanaUIDatePicker {...props} />
  </div>
));

DatePicker.displayName = 'DatePicker';
