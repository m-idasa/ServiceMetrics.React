import React, { useState } from 'react';

import { CardActions, CardContent, Box, Paper, Radio, FormControl, RadioGroup, FormControlLabel } from '@mui/material';

import { DataGrid } from '@mui/x-data-grid';

import PeriodSelector from './PeriodSelector';

import { fetchData } from '../utils/api';


function LoginTabPanel(){

  const [logedinUsers, setLogedinUsers] = useState([])

  const [notlogedinUsers, setNotLogedinUsers] = useState([])

  const [loginPeriod, setLoginPeriod] = useState({ id: 0, name: 'روزانه'})
  
  const columns = [

    { field: 'id', headerName: 'کد کاربری', width: 100 },

    { field: 'companyName', headerName: 'ارکان بازار', width: 300 },

    { field: 'cnt', headerName: 'تعداد ورود', width: 100 },
    
  ];

  const allPeriods = [

    { id: 0, name: 'روزانه'},

    { id: 1, name: 'هفتگی'},

    { id: 2, name: 'ماهانه'}
  
  ]

  const [radio, setRadio] = React.useState('');
  
  const paginationModel = { page: 0, pageSize: 5 };

  const handleLogedIn = async() => {

    try{
  
      const result = await fetchData('logedinusers', "GET" , loginPeriod.id);
  
      result !== null && setLogedinUsers(result);
    
    } catch (error) {
  
      console.error('Error fetching login users:', error);
  
    }
    
  }
  
  const handleNotLogedIn = async() => {
  
    try{
  
      const result = await fetchData('notlogedinusers', "GET" , loginPeriod.id);
  
      result !== null && setNotLogedinUsers(result);
      
    } catch (error) {
  
      console.error('Error fetching login users:', error);
    
    }
  
  }

  const handleRadioChange = (event) => {

    const value = event.target.value
    
    console.log(value)
    setRadio(value);

    if (value === "login")

      handleLogedIn()
    
    else if (value === "notlogin")

      handleNotLogedIn()
    
  };

  return(
    <>
      <CardActions>

        <PeriodSelector id={"popupPeriod"} period={loginPeriod} allPeriods={allPeriods} setPeriod={setLoginPeriod} />

        <FormControl variant="standard">

          <RadioGroup

            row

            aria-labelledby="demo-error-radios"

            name="logType"

            value={radio}

            onChange={handleRadioChange}

          >

            <FormControlLabel value="login" control={<Radio />} label="ورود به سامانه" />

            <FormControlLabel value="notlogin" control={<Radio />} label="عدم ورود به سامانه" />

          </RadioGroup>

        </FormControl>

      </CardActions>

      <CardContent>

        <Box sx={{display: 'flex', justifyContent: "center", alignItems: "center"}}>

          <h4 dir='rtl'>گزارش {radio === "notlogin" ? " عدم ورود " : " ورود "} ارکان بازار به سامانه</h4>

        </Box>

        <Box sx={{mb:3, display: 'flex', justifyContent: "center", alignItems: "center"}}>

        {

          radio === "login" ?

          <Paper sx={{ height: 400, width: '50%', mb: 10}}>
    
            <DataGrid
  
              rows={logedinUsers}

              columns={columns}

              initialState={{ pagination: { paginationModel } }}

              pageSizeOptions={[5, 10]}

              sx={{ border: 0 }}

              localeText={'right'}

            />

          </Paper> :

          radio === "notlogin" && 

          <Paper sx={{ height: 400, width: '50%', mb: 10 }}>
    
            <DataGrid
      
              rows={notlogedinUsers}
  
              columns={columns}
  
              initialState={{ pagination: { paginationModel } }}
  
              pageSizeOptions={[5, 10]}
  
              sx={{ border: 0 }}

              localeText={'right'}

            />  
  
          </Paper>

        }

        </Box>

      </CardContent>
      
  </>

  )

}
export default LoginTabPanel;