import React from 'react';

import { FormControl, InputLabel, Select, MenuItem, Checkbox, ListItemText } from '@mui/material';

const allPeriods = [

  { id: 0, name: 'روزانه'},

  { id: 1, name: 'هفتگی'},

  { id: 2, name: 'ماهانه'}
]

const PeriodSelector = ({ id, period, setPeriod }) => (
  

  <FormControl sx={{width: '20%'}}>

    <InputLabel>انتخاب دوره زمانی: </InputLabel>

    <Select

      id={id}

      style={{backgroundColor: '#E0E1DD'}}

      value={period}

      onChange={(e, value) => {setPeriod(value.props.value); }}

      renderValue={(selected) => selected.name}
    >

      {allPeriods.map((p) => (

        <MenuItem key={p.id} value={p}>

          <Checkbox checked={period.name === p.name} />

          <ListItemText primary={p.name} />

        </MenuItem>

      )
      
      )}

    </Select>

  </FormControl>

);


export default PeriodSelector;