import React, { useState, useEffect } from 'react';

import moment from 'moment-jalaali';

import {AppBar, Grid, Toolbar, Box} from '@mui/material';

import Typography from '@mui/material/Typography';

import IconButton from '@mui/material/IconButton';

import Avatar from '@mui/material/Avatar';

import logo from '../img/TSETMC.jpg';

const palette= {

  main: '#0f1923',
      
  secondary: '#0D1B2A'
  
};

function Header () {

  const [currentDate, setCurrentDate] = useState('');
  
  setInterval(() => {
  
    setCurrentDate(moment().format('jYYYY/jMM/jDD hh:mm:s'))
  
  }, 1000)
  
  return (
    <AppBar position="static" style={{backgroundColor: palette['secondary'], height:100, minHeight: 100 }}> 

      <Toolbar sx={{justifyContent: "center", alignItems: "center", display: 'flex', minHeight: 100 }} >

        <Grid container>

          <Grid xs={1}>

          <Box  sx={{justifyContent: "center", alignItems: "center", display: 'flex', minHeight: 100 }}>
            <IconButton size='large'>
                
              <Avatar alt="Remy Sharp" src={logo} />
                
            </IconButton>
            </Box>

          </Grid>

          <Grid xs={2}>

          <Box  sx={{justifyContent: "center", alignItems: "center", display: 'flex', minHeight: 100 }}>
            <Typography
                
              variant="h6"
              
              component="a"
              
              sx={{
              
                mr: 2,
              
                display: { xs: 'none', md: 'flex' },
              
                fontFamily: 'monospace',
              
                fontWeight: 900,
            
                letterSpacing: '.3rem',
              
                color: 'inherit',
              
                textDecoration: 'none',
              
              }}
            
            >
            
              TSETMC
            
            </Typography>
            </Box>
          </Grid>
            
          <Grid xs={7}></Grid>
            
          <Grid xs={2}>
          <Box  sx={{justifyContent: "center", alignItems: "center", display: 'flex', minHeight: 100 }}>
            <div>{currentDate}</div>
            </Box>
          </Grid>
            
        </Grid>
              
              
      </Toolbar>
    </AppBar>

  )
    

}


export default Header;