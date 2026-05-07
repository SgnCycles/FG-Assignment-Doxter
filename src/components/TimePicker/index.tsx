import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { TimePicker } from '@mui/x-date-pickers/TimePicker'
import { Stack } from '@mui/material'
import type { TimePickerProps } from '../../Types/types'

const TimePickerContainer = ({startTime, endTime, onStartChange, onEndChange}:TimePickerProps) => {

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Stack direction={{xs: 'row', sm: 'column'}} spacing={{xs: 1.5}}>
        <TimePicker
          label='Start'
          value={startTime}
          onChange={onStartChange}
        />
        <TimePicker
          label='End'
          value={endTime}
          onChange={onEndChange}
        />
      </Stack>
    </LocalizationProvider>
  );
}

export default TimePickerContainer