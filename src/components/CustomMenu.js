import React from 'react';

import DateSelector from './DateSelector';

import ClientSelector from './ClientSelector';

import ServiceSelector from './ServiceSelector';

import ClearIcon from '@mui/icons-material/Clear';

import { Box, Grid, Button} from '@mui/material';

function CustomMenu({ dates, setDates, clients, setClients, services, setServices, allClients, allServices, handleAllCharts, handleFilter, clientIsMultiple, serviceIsMultiple }) {

    return(

      <Box sx={{width: '100%', backgroundColor:'#E0E1DD', m: 2, p: 2}}>

        <Grid container>
        
        <Grid item xs={12} md={2} sx={{p:1}}>
        
          <Box sx = {{backgroundColor: '#E0E1DD', borderRadius:'3%', justifyContent: "center", alignItems: "center", display: 'flex', border: 1, borderColor: 'grey.500'}}>
      
            <DateSelector dates={dates} setDates={setDates} />
      
          </Box>
      
        </Grid>
      
        <Grid item xs={12} md={3} sx={{p:1}}>
      
          <ClientSelector clients={clients} setClients={setClients} isMultiple={clientIsMultiple} allClients={allClients}/>
      
        </Grid>
      
        <Grid item xs={12} md={3} sx={{p:1}}>
      
          <ServiceSelector services={services} setServices={setServices} isMultiple={serviceIsMultiple} allServices={allServices}/>
      
        </Grid>
      
        <Grid sx={{p:1, justifyContent: "center", alignItems: "center", display: 'flex'}} xs={6} md={1.25} >
      
          <Button variant="contained" disabled={dates.length < 1 || services.length < 1 || clients.length < 1} sx={{ fontSize: 14 , color: 'white' }} onClick={handleAllCharts}>نمایش گزارش ها</Button>
      
        </Grid>
      
        <Grid sx={{p:1, justifyContent: "center", alignItems: "center", display: 'flex'}} xs={6} md={1.25}>
      
          <Button style={{ fontSize: 14, color:'#1976d2' }} onClick={handleFilter} >حذف فیلترها <ClearIcon sx={{top:'5px'}}/></Button>
      
        </Grid>
      
        </Grid>
      
      </Box>
    )
}

export default CustomMenu;