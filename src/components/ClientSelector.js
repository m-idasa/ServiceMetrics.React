import React from 'react';

import { FormControl, Autocomplete, TextField } from '@mui/material';


function ClientSelector ( {clients, setClients, isMultiple, allClients} ) {

  
  

  return(
  <FormControl fullWidth>

    <Autocomplete

      style={{ backgroundColor: '#E0E1DD' }}
    
      disableListWrap
    
      {...isMultiple && 'disableCloseOnSelect'}
    
      filterSelectedOptions 
          
      multiple={isMultiple}
          
      getOptionDisabled={(option) =>
          
        (!isMultiple || clients.length > 0) && option !== null && option === allClients[0]
                  
      }
      
      limitTags={2}
                  
      id="multiple-clients"
                  
      options={allClients}
                  
      getOptionLabel={(option) =>  option !== null && option.companyName}
            
      renderInput={(params) => (
            
        <TextField {...params} label="مشتریان" placeholder="مشتریان"/>
                
      )}
                  
      value={isMultiple ? clients: (clients.length === 1) ? clients[0] : null}
                  
      onChange={(e, value) => setClients(isMultiple ? value : [value])}


    />

  </FormControl>

);

}

export default ClientSelector;