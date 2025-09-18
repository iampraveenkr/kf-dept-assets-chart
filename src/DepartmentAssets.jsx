import React, { useState, useEffect } from 'react';
import { DualAxes } from '@ant-design/plots';
import { Card } from 'antd';

const App = () => {
  const [apiData, setApiData] = useState([]);
  const [xField, setXField] = useState('');
  const [yFields, setYFields] = useState([]);
  const [tooltipLabels, setTooltipLabels] = useState({});
  let kf = window.kf;
  const accountId = kf.account._id;
  const application_id = kf.app._id;

  useEffect(() => {

    fetchData();
  }, []);


  const fetchData = async () => {
    let kf = window.kf;
    let formId = "Tangible_Asset_Master_A01";
    let reportId = "Department_Based_Assigned_Assets_C_A01";
    const apiUrl =
      '/form-report/2/'+accountId+'/'+formId+'/'+reportId+'?apply_preference=true&_application_id='+application_id;

    const headers = new Headers({
      'X-Access-Key-Id': 'Akd0ce21f9-a691-48a2-b662-13b088074886',
      'X-Access-Key-Secret': 'KLIQwUYLXV5KR0lEzTx1eHVMQL1LUP02waaB9A2x48jwxUuFqc5gw3gWqEr66gABLT4uxC3aweTuCKCrVdlzg',
    });

  
      const response = await kf.api(apiUrl, { headers:{
        "content-type": "application/json"
      } });
     
      const data = await response;

      setApiData(data); // Store the entire API response
      setXField(data.Columns[0].Id); // Set the X field dynamically
      setYFields([data.Values[0].Id, data.Values[0].Id]); // Set the Y field(s) dynamically
    
   // Create a map of tooltip labels
   const tooltipLabelsMap = {};
   tooltipLabelsMap[data.Columns[0].Id] = 'Allocation'; // Customize the X-axis label
   tooltipLabelsMap[data.Values[0].Id] = 'Allocation'; // Customize the Y-axis label

   setTooltipLabels(tooltipLabelsMap);
  
  
  };


  // Check if apiData is empty before rendering the chart
  if (apiData.length === 0) {
    return <div>Loading...</div>;
  }

  const separatorLineStyle = {
    height: '1px',
    backgroundColor: '#ddd',
    margin: '16px 0',
    marginLeft: '-50px'
  };
  const cardHeadStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    textAlign: 'left',
  };
  const titleStyle = {
    fontWeight: '600',
    fontSize: '13px',
    marginBottom: '15px', // Add margin to move the title down slightly
    marginTop: '15px', // Add margin to the top
    marginLeft: '24px', // Add margin to the left
  };


  const config = {
    data: [apiData.Data, apiData.Data],
    xField: xField, // Dynamic X field
    yField: yFields, // Dynamic Y field(s)
    legend: false,
    autoFit: false,
    appendPadding: 5,
    height:280,
    geometryOptions: [
      {
        geometry: 'column',
        color: '#E29578',
        columnWidthRatio: 0.2,
      },
      {
        geometry: 'line',
        color: '#66B1DB',
        smooth: true,
        lineStyle: {
          lineWidth: 2,
          lineDash: [7, 10],
        },
      },
    ],
    tooltip: {
        shared: true, // Enable shared tooltip for both axes
        formatter: (datum) => {
          // Use the dynamically set tooltip labels
          return {
            name: tooltipLabels[xField], // Custom label for X-axis
            value: datum[yFields[0]], // Custom label for Y-axis
          };
        },
      },
      yAxis: {
        label: {
          position: 'left', // Show y-axis labels on the left side
        },
        right: {
          label: null, // Hide y-axis labels on the right side
        }, 
      },
  };
  return (
    <div>
      <Card title="DEPARTMENT ASSETS" headStyle={cardHeadStyle} style={titleStyle}>
        <div style={separatorLineStyle}></div>
        <DualAxes {...config} />
      </Card>
    </div>
  );
  //return <DualAxes {...config} />;
};

export default App;
