import React from 'react';

import { FormControl, Autocomplete, TextField } from '@mui/material';


function ServiceSelector ( {services, setServices, isMultiple, allServices} ) {

  


  return(

  <FormControl fullWidth>
 
    <Autocomplete

      style={{ backgroundColor: '#E0E1DD' }}

      disableListWrap

      {...isMultiple && 'disableCloseOnSelect'}

      filterSelectedOptions 
      
      multiple={isMultiple}
      
      getOptionDisabled={(option) =>
      
        (!isMultiple || services.length > 0) && option != null && option === allServices[0]
              
      }
      
      limitTags={2}
              
      id="multiple-services"
              
      options={allServices}
              
      getOptionLabel={(option) =>  option != null && option.serviceDesc}
              
      renderInput={(params) => (
        
        <TextField {...params} label="سرویس ها" placeholder="سرویس ها" />
            
      )}
              
      value={isMultiple ? services: (services.length === 1) ? services[0] : null}
              
      onChange={(e, value) => setServices(isMultiple ? value : [value])}

    />

  </FormControl>

);
}

export default ServiceSelector;