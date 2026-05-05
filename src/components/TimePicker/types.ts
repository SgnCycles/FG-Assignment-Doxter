import { Dayjs } from 'dayjs';

export type TimePickerProps = {
  startTime: Dayjs | null,
  endTime: Dayjs | null,
  onStartChange: (value:Dayjs | null) => void,
  onEndChange: (value:Dayjs | null) => void
}
