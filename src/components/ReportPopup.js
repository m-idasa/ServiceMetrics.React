import React from 'react';

import { Unstable_Popup as BasePopup } from '@mui/base/Unstable_Popup';

import { Button, Box, List, Typography, ListItem, ListItemButton, ListItemText } from '@mui/material';


function RenderRow({username}) {

  return (
    
    <ListItem key={username}  component="div" disablePadding>
    
      <ListItemButton>
    
        <ListItemText 
    
          primary={
              
            <React.Fragment>
                    
              <Typography
                
                component="span"
                    
              >
                  
                {username}
                
              </Typography>
                
            </React.Fragment>
                
          } 
              
        />
            
      </ListItemButton>
          
    </ListItem>
        
  );
    
}

const ReportPopup = ({id, buttonText, open, anchor, data, listId, handleAction}) => {

  return(

  <>

    <Button variant='contained' style={{width: '35%', marginRight:5, fontSize: 18, backgroundColor: '#dfe3e3', color: '#414746' }} onClick={handleAction}>

      {buttonText}

    </Button>

    <BasePopup 
        
      id={id} 
        
      open={open} 

      anchor={anchor}

      placement={'paper'} 
    >
  
      <Box
        
        sx={{
        
          position: 'absolute', 
      
          top: 40, 
      
          left: -10, 
      
          right: 0, 
      
          maxHeight: 300, 
      
          width: 366.7,
      
          overflowY: 'scroll', 
      
          backgroundColor: 'white', 
      
          boxShadow: '0px -2px 10px rgba(0, 0, 0, 0.2)', 
      
          borderTop: '1px solid #ddd', 
      
          zIndex: 1000,
      
          fontWeight: 500,
      
          fontSize: `0.875rem`,
      
          padding: '12px 16px',
      
          margin: '8px',
      
          borderRadius: '8px'
    
        }}
      
      >

        <List id= {listId} >

          {data.length > 0 ? 

            data.map((user) => ( <RenderRow username={user}/> ) ) :

            "اطلاعاتی جهت نمایش وجود ندارد."
        
          }
      
        </List>
    
      </Box>
  
    </BasePopup>

  </>

  );

}

export default ReportPopup;

