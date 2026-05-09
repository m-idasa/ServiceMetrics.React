import React from 'react';

import DatePicker from 'react-multi-date-picker';

import persian from 'react-date-object/calendars/persian';

import persian_fa from 'react-date-object/locales/persian_fa';

import { FormControl } from '@mui/material';

import InputIcon from 'react-multi-date-picker/components/input_icon';


const DateSelector = ({ dates, setDates }) => (

  <FormControl fullWidth style={{ left: '-25%'}}>

    <label style={{ color: '#000', opacity: 0.6}} >بازه زمانی</label>

    <DatePicker

      calendar={persian}

      locale={persian_fa}

      value={dates}

      onChange={setDates}

      range

      calendarPosition='bottom-right'

      render={(value, openCalendar) => {

        return (

          <InputIcon onClick={openCalendar} value={value} style={{ textAlign: 'left', width: '70%', backgroundColor: '#E0E1DD', borderColor: '#E0E1DD' }}/>
          
        )}
      }
      
    />

  </FormControl>

);


export default DateSelector;