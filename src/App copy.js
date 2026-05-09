import React, { useState, useEffect } from 'react';

import Header from './components/Header';

import DateSelector from './components/DateSelector';

import ClientSelector from './components/ClientSelector';

import ServiceSelector from './components/ServiceSelector';

import PeriodSelector from './components/PeriodSelector';

import ChartContainer from './components/ChartContainer';

import { fetchData } from './utils/api';

import { Container, Grid, Button, Alert } from '@mui/material';

import moment from 'moment-jalaali';



const App = () => {

  const [dates, setDates] = useState([]);

  const [clients, setClients] = useState([]);

  const [allClients, setAllClients] = useState([]);

  const [services, setServices] = useState([]);

  const [allServices, setAllServices] = useState([]);

  const [barData, setBarData] = useState(null);

  const [circleData, setCircleData] = useState(null);

  const [period, setPeriod] = useState({id: 0, name: "روزانه"})

  const allPeriods = [
    {id: 0, name: "روزانه"},
    {id: 1, name: "هفتگی"},
    {id: 2, name: "ماهانه"}
  ]

  const [alerts, setAlerts] = useState({ client: false, service: false, date: false, period: false });

  const [currentDate, setCurrentDate] = useState('');
  
  useEffect(() => {
  
    setInterval(() => {
  
      setCurrentDate(moment().format('jYYYY/jMM/jDD hh:mm:s'))
  
    }, 1000)
  
  },[]);

  // Load initial data

  useEffect(() => {

    fetchData('clients')

    .then(response => {

      setAllClients([{id: "-1", companyName: "همه"}, ...response]);

    });

    fetchData('services')

    .then(response => {

      setAllServices([{serviceName: "-1", serviceDesc: "همه"}, ...response]);

    });

  }, []);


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

    }

    const data = {

      from: new Date(dates[0]),

      to: new Date(dates[1]),

      clients: clients.map(t => t.id),

      services: services.map(t => t.serviceName),

      timePeriod: period.id

    };

    try {

      const result = await fetchData('line', 'POST', data);


      result.results.forEach((record) => (allDates.includes(record.from)?null:allDates.push(record.from)));

      result.results.forEach((record) => (!allLables.includes(record.rName) && (record.rName !== null) && (record.rName !== "-1")?allLables.push(record.rName):null));

      for(var i =0; i < allLables.length; i++){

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

    }

    const data = {

      from: new Date(dates[0]),

      to: new Date(dates[1]),

      clients: clients.map(t => t.id),

      services: services.map(t => t.serviceName)

    };

    try {

      const result = await fetchData('circle', 'POST', data);

      setCircleData(result);

    } catch (error) {

      console.error('Error fetching circle chart data:', error);

    }

  };

  //const dailyPalette = ['#549375', '#913963'];

  const palette = ["#274191","#3e479a","#534da3","#6652ac","#7a57b5","#8d5cbe","#a061c7","#b365d0","#c768d9","#db6ce2"];

  return (

    <Container fullWidth>

      <Header currentDate={currentDate}/>

      <Grid container spacing={2}>

        <Grid item xs={12} md={6}>

          <DateSelector dates={dates} setDates={setDates} />

        </Grid>

        <Grid item xs={12} md={6}>

          <PeriodSelector period={period} setPeriod={setPeriod} allPeriods={allPeriods} />

          <ClientSelector clients={clients} setClients={setClients} allClients={allClients} isMultiple />

          <ServiceSelector services={services} setServices={setServices} allServices={allServices} isMultiple />

        </Grid>

        {
        <Grid item xs={12}>

          <Button variant="contained" onClick={handleBarChart}>

            رسم نمودار میله ای

          </Button>

          <Button variant="outlined" onClick={handleCircleChart} sx={{ marginLeft: '10px' }}>

            رسم نمودار دایره‌ای

          </Button>

        </Grid>
        }
        {alerts.client && <Alert severity="error">مشتری انتخاب نشده است!</Alert>}

        {alerts.service && <Alert severity="error">خدمت انتخاب نشده است!</Alert>}

        {alerts.date && <Alert severity="error">تاریخ‌ها به درستی انتخاب نشده‌اند!</Alert>}

        {alerts.period && <Alert severity="error">دوره زمانی انتخاب نشده است!</Alert>}

      </Grid>

      {barData && <ChartContainer data={barData} chartType="bar" colors={palette} />}

      {circleData && <ChartContainer data={circleData} chartType="pie" colors={palette} />}

    </Container>

  );

};


export default App;