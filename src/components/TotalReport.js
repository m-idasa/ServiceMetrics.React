
import React  from "react";

import {Paper, styled, Grid  } from '@mui/material';


const TotalReport = ({total}) => {

  const Item = styled(Paper)(() => ({
    
    backgroundColor: '#182437',
    
    height: 90,
    
    textAlign: 'center',
    
    color: '#fff',
    
    borderRadius: 0,
          
  }));

  return(

    <Grid container sx={{mt:5, mb:5}}>

      <Grid item xs={6} md={3} >

        <Item>
            
          <label>total request</label><br/> 

          <div style={{ fontWeight: 'bold', fontSize: 28 }}>

            {total.totalRequest}

          </div>

        </Item>

      </Grid>
        
      <Grid item xs={6} md={3}>

        <Item>
            
          <label>total response</label><br/> 

          <div style={{ fontWeight: 'bold', fontSize: 28 }}>

            {total.totalResponse}

          </div>

        </Item>

      </Grid>

      <Grid item xs={6} md={3}>

        <Item>

          <label>average waiting time</label><br/>

          <div style={{ fontWeight: 'bold', fontSize: 28 }}>
              
            {total.averageWaitingTime}
           
          </div>

        </Item>

      </Grid>

      <Grid item xs={6} md={3}>

        <Item>

          <label>faild response</label><br/> 
            
          <div style={{ fontWeight: 'bold', fontSize: 28 }}>
              
            {total.faildResponse}

          </div>

        </Item>

      </Grid>

    </Grid>
  )
}

export {TotalReport};