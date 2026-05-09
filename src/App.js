import React, { useState, useEffect } from 'react';

import Header from './components/Header';

import PeriodSelector from './components/PeriodSelector';

import ChartContainer from './components/ChartContainer';

import {TotalReport} from './components/TotalReport';

import { fetchData } from './utils/api';

import { PageContainer } from '@toolpad/core/PageContainer';

import MenuIcon from '@mui/icons-material/Menu';

import axios from 'axios';

import { Card, CardActions, CardContent, Box, Grid, Button, Alert, AppBar } from '@mui/material';

import './App.css'

import "./styles.css";

import Tabs from '@mui/material/Tabs';

import Tab from '@mui/material/Tab';

import PropTypes from 'prop-types';

import { hubConnection, startConnection } from "./utils/signalRService"

import LoginTabPanel from './components/CustomTabPanel';

import CustomMenu from './components/CustomMenu';
import { useOnMount } from '@mui/x-data-grid/internals';

function a11yProps(index) {

  return {

    id: `simple-tab-${index}`,

    'aria-controls': `simple-tabpanel-${index}`,

  };

}

function CustomTabPanel(props) {

  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function App() {

  const [barData, setBarData] = useState(null);

  const [circleData, setCircleData] = useState(null);

  const [total, setTotal] = useState(null);

  const [dates, setDates] = useState([]);

  const [clients, setClients] = useState([{id: "-1", companyName: "همه"}]);

  const [services, setServices] = useState([{serviceName: "-1", serviceDesc: "همه"}]);

  const [period, setPeriod] = useState({ id: 0, name: 'روزانه'});

  const [showMenu, setShowMenu] = useState(true);

  const [showChart, setShowChart] = useState(false);

  const [dailyLogin, setDailyLogin] = useState(null);

  const [totalPerHour, setTotalPerHour] = useState(null)

  const [alerts, setAlerts] = useState({ client: false, service: false, date: false, period: false });

  // Load initial data
  const navyBlue = {
    50: '#E0E1DD',
    //100: '#ACB7C3',
    100: '#C6CCD0',
    200: '#778DA9',
    300: '#415A77',
    400: '#182437',
    500: '#1B263B',
    600: '#0D1B2A'
  }

  const handleMenu = () => {

    if(!showMenu)

      initializeClientsAndServices()

    setShowMenu(!showMenu)

  }
  // Handle Line Chart

  const handleBarChart = async () => {

    const allDates = [];

    const allLables = [];

    const allData = [];

    const series = [];

    if (!clients.length || !services.length || dates.length < 2) {

      setAlerts({

        client: !clients.length,

        service: !services.length,

        date: dates.length < 2,

        period: Boolean(period)

      });

      return;

    } else
     
    setAlerts({
      
      client: false,

      service: false,

      date: false,

      period: false

    })



    const data = {

      from: new Date(dates[0]),

      to: new Date(dates[1]),

      clients: clients.map(t => t.id.toString()),

      services: services.map(t => t.serviceName),

      timePeriod: period.id

    };

    try {

      const result = await fetchData('line', 'POST', data);

      result.results.forEach((record) => (allDates.includes(record.from)?null:allDates.push(record.from)));

      result.results.forEach((record) => (!allLables.includes(record.rName) && (record.rName !== null) && (record.rName !== "-1")?allLables.push(record.rName):null));

      for(var i = 0; i < allLables.length; i++){

        allData.push(new Array(allDates.length).fill(0))

      }

      var x = -1;

      var y = -1;

      result.results.forEach(element => {

        x = allLables.indexOf(element.rName)

        y = allDates.indexOf(element.from)

        if(x !== -1 && y !== -1){

          allData[x][y] = element.rCount;

        }

      });

      for(var j=0; j<allLables.length; j++){

          series[j] = {

            id: allLables[j],

            data: allData[j],

            label: allLables[j],

            highlightScope: {

              highlight: 'item'

            },

            showMark: false
            
          }

        }

      setBarData({series: series, allDates: allDates});

    } catch (error) {

      console.error('Error fetching line chart data:', error);

    }

  };


  // Handle Circle Chart

  const handleCircleChart = async () => {

    if (!clients.length || !services.length || dates.length < 2) {

      setAlerts({

        client: !clients.length,

        service: !services.length,

        date: dates.length < 2,

      });

      return;

    } else
     
      setAlerts({
        
        client: false,

        service: false,

        date: false
      })

    const data = {

      from: new Date(dates[0]),

      to: new Date(dates[1]),

      clients: clients.map(t => t.id.toString()),

      services: services.map(t => t.serviceName)

    };

    try {

      const result = await fetchData('circle', 'POST', data);

      setCircleData(result);

    } catch (error) {

      console.error('Error fetching circle chart data:', error);

    }

  };

const handleTotal = async () => {

  if (!clients.length || !services.length || dates.length < 2) {

    setAlerts({

      client: !clients.length,

      service: !services.length,

      date: dates.length < 2,

    });

    return;

  }

  setTotal(null)
  const data = {

    from: new Date(dates[0]),

    to: new Date(dates[1]),

    clients: clients.map(t => t.id.toString()),

    services: services.map(t => t.serviceName)

  };

  try {

    const result = await fetchData('total', 'POST', data);

    setTotal(result);

  } catch (error) {

    console.error('Error fetching total data:', error);

  }
    
}

  const handleAllCharts = () => {

    setShowChart(true);

    handleTotal()

    handleBarChart();

    handleCircleChart();

  }

  //const dailyPalette = ['#549375', '#913963'];

  const palette = ["#274191","#3e479a","#534da3","#6652ac","#7a57b5","#8d5cbe","#a061c7","#b365d0","#c768d9","#db6ce2"];

  const dynamicReportGenerator = async () => {
    
    try{

      const result = await fetchData('totalperhour');

      result !== null && setTotalPerHour(result);
    
    } catch (error) {

        console.error('Error fetching total per hour:', error);
  
    }

    try{

      const result = await fetchData('dailylogin');

      if(result === null)

        return
      
      for(var d in result.data){

          result.data[d].label = (result.data[d].label + ": " + String(result.data[d].value))

        }

      setDailyLogin(result)

    } catch (error) {

      console.error('Error fetching daily login:', error);
  
    }

  }
  
const [allClients, setAllClients] = useState([]);

const [allServices, setAllServices] = useState([]);

function initializeClientsAndServices(){

  fetchData('clients')
  
  .then(response => {
    
    setAllClients([{id: "-1", companyName: "همه"}, ...response]);
  
  });

  fetchData('services')
  
  .then(response => {
  
    setAllServices( [{serviceName: "-1", serviceDesc: "همه"}, ...response]);
  
  });

}

useOnMount(() => {

  startConnection(); 

  if ( dates.length === 0) {

    let t = new Date();

    dates[0]  = new Date(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate() - 30))

    dates[1] = t;

  }

  handleTotal()

  initializeClientsAndServices()

})

hubConnection.on("ReceiveMessage", function (type, message) {
  //console.log(typeof message)
  if (type === "totalperhour")

    setTotalPerHour(message)

  if (type === "logincircle")

    setDailyLogin(message);

});

const [clientIsMultiple, setClientIsMultiple] = useState(true);
    
  const [serviceIsMultiple, setServiceIsMultiple] = useState(true);

  useEffect(() => {
    
    if ( clients.length === 1 && clients[0] === null )
          
      setClients([])
  
    if ( clients.length > 1 ) 
          
      setServiceIsMultiple(false)
    
    else if ( services.length > 1 )
    
      setClientIsMultiple(false)
    
    else if ( ( clients.length > 0 && clients[0] !== null && clients[0].companyName === "همه" ) || 
    
    ( services.length > 0 && services[0] !== null && services[0].serviceDesc === "همه" ))
    
    {
    
      setServiceIsMultiple(false)
    
      setClientIsMultiple(false)
    
    }
    
    else {
        
      if ( clients.length < 2 )
    
        setServiceIsMultiple(true)
        
      if ( services.length < 2 )
    
        setClientIsMultiple(true)
        }
    
      }, [ clients, services ]);
  
      
  function handleFilter(){

      setPeriod({ id: 0, name: 'روزانه'})
      
      setClients([])

      setServices([])

      setDates([])

      setTotal(null)

      setCircleData(null)

      setBarData(null)

      setShowChart(false)

  }
   
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    
    setValue(newValue);
  
  };

  return (
    <>
    
      <Header/>

      <PageContainer maxWidth={false} dir='rtl'  sx={{mt: -2, background: navyBlue[300], pb:40}}>

        <Box sx={{ bgcolor: navyBlue[100], width: '100%' }}>
          
          <AppBar position="static" sx={{bgcolor: navyBlue[400]}}>
          
            <Tabs value={value} onChange={handleChange} aria-label="basic tabs example" sx={{color: 'white'}}>
          
              <Tab label="گزارش لحظه ای" {...a11yProps(0)} />
          
              <Tab label="گزارش درخواستی" {...a11yProps(1)} />
          
            </Tabs>
          
          </AppBar>
          
          <CustomTabPanel value={value} index={0}>
          
            <Grid container>

<Grid sx={{ p: 1 }} xs={12} md={6}>

  <Card style={{backgroundColor: navyBlue['50'], maxHeight:450}}>

    <CardContent>
    
      <>

        <h4 dir='rtl'>نمودار دایره ای تعداد دفعات ورود کاربران در یک روز گذشته</h4>

        {dailyLogin?

          <ChartContainer data={dailyLogin} chartType="pie" colors={palette} /> : 

          <div></div>

        }

      </> 

    </CardContent>

  </Card>

</Grid>

<Grid sx={{ p: 1 }} xs={12} md={6}>

  <Card style={{backgroundColor: navyBlue['50'], maxHeight:450}} >  

    <CardContent>

      <h4 dir='rtl'>نمودار میله ای تعداد درخواست های کاربران در یک ساعت گذشته</h4>

        {totalPerHour?

          <ChartContainer data={totalPerHour} chartType="line" colors={palette} />:

            <div></div>

        }

    </CardContent>

  </Card>

</Grid>

<Grid   xs={12} md={12}>

  <Card sx={{direction:'rtl', backgroundColor: navyBlue['50'], height:600, m: 0.75}}>

    <LoginTabPanel />

  </Card>

</Grid>

</Grid>
          
          </CustomTabPanel>
          
          <CustomTabPanel value={value} index={1}>
          
            <Grid container>

<Button onClick={handleMenu}>

  <MenuIcon fontSize='large'/>

</Button>

{ showMenu && 

    <CustomMenu 

      dates = {dates} 
      
      setDates = {setDates} 
      
      clients = {clients} 
      
      setClients = {setClients} 
      
      services = {services}
    
      setServices = {setServices} 

      allClients  = {allClients}

      allServices = {allServices}
      
      handleAllCharts = {handleAllCharts} 
      
      handleFilter = {handleFilter} 

      clientIsMultiple = {clientIsMultiple}

      serviceIsMultiple = {serviceIsMultiple}

    /> 
}

<Grid container>
  
  {alerts.client && <Alert severity="error" onClose={() => alerts.client = false} >مشتری انتخاب نشده است!</Alert>}

  {alerts.service && <Alert severity="error" onClose={() => alerts.service = false} >خدمت انتخاب نشده است!</Alert>}

  {alerts.date && <Alert severity="error" onClose={() => alerts.date = false} >تاریخ‌ها به درستی انتخاب نشده‌اند!</Alert>}

  {alerts.period && <Alert severity="error" onClose={() => alerts.period = false} >دوره زمانی انتخاب نشده است!</Alert>}

</Grid>

{total &&

 <TotalReport total={total} />

}

{ showChart && 

  <Grid container>

    <Grid sx={{ p: 1 }} xs={12} md={6}>

      <Card style={{backgroundColor: navyBlue['50'], maxHeight:500}}>

        <CardContent>

          <h4 dir='rtl'>

            نمودار دایره ای تعداد درخواست {(clients.length > 1 || (clients.length > 0 && clients[0] !== null && clients[0].companyName === "همه") ) && services.length > 0 && services[0] !== null && services[0].serviceDesc}
          
            {(services.length > 1 || (services.length > 0 && services[0] !== null && services[0].serviceDesc === "همه") ) && clients.length > 0 && clients[0] !== null && clients[0].companyName} 
          
          </h4>

          {circleData && <ChartContainer data={circleData} chartType="pie" colors={palette} />}

        </CardContent>

      </Card>

    </Grid>

    <Grid sx={{ p: 1 }} xs={12} md={6}>

      <Card style={{backgroundColor: navyBlue['50'], maxHeight:500}}>

        <CardActions>

          <PeriodSelector id={'barPeriod'} period={period} setPeriod={setPeriod} />

          <Button onClick={handleBarChart}>نمایش گزارش</Button>
  
        </CardActions>

        <CardContent>

          <h4 dir='rtl'>
            
            نمودار میله ای تعداد درخواست {(clients.length  > 1 ||  (clients.length > 0 && clients[0] !== null && clients[0].companyName === "همه") ) && services.length > 0 && services[0] !== null && services[0].serviceDesc}
          
            {(services.length > 1 || (services.length > 0 && services[0] !== null && services[0].serviceDesc === "همه") ) && clients.length > 0 && clients[0] !== null && clients[0].companyName} 
          
          </h4>

          {barData && <ChartContainer data={barData} chartType="bar" colors={palette} />}

        </CardContent>

      </Card>

    </Grid>

  </Grid>
}

</Grid>
          
          </CustomTabPanel>  
        
        </Box>

      </PageContainer>

    </>
  );
}
export default App;
