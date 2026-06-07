
// Primer grafico: Numero de usuarios registrados en el tiempo
Highcharts.chart("container1", {
  chart: {
    type: "line",
  },
  title: {
    text: "Numero de usuarios registrados en el tiempo",
  },
  xAxis: {
    type: "datetime",
    dateTimeLabelFormats: {
      month: "%b %e, %Y",
    },
    title: {
      text: "Fecha",
    },
  },
  yAxis: {
    title: {
      text: "Numero de usuarios",
    },
  },
  legend: {
    align: "left",
    verticalAlign: "top",
    borderWidth: 0,
  },

  tooltip: {
    shared: true,
    crosshairs: true,
  },

  series: [
    {
      name: "Usuarios",
      data: [],
      lineWidth: 1,
      marker: {
        enabled: true,
        radius: 4,
      },
      color: "#FC2865",
    },
  ],
});


fetch("/get-fecha-registros-data")
  .then((response) => response.json())
  .then((data) => {
    let parsedData = data.map((item) => {
      const [year, month, day] = item.date
        .split("-")
        .map((part) => parseInt(part, 10));
      return [
        Date.UTC(year, month - 1, day), // javascript month indices start from 0 !
        item.count,
      ];
    });

    // Get the chart by ID
    const chart = Highcharts.charts.find(
      (chart) => chart && chart.renderTo.id === "container1"
    );

    // Update the chart with new data
    chart.update({
      series: [
        {
          data: parsedData,
        },
      ],
    });
  })
  .catch((error) => console.error("Error:", error));

// Segundo grafico: gráfico de torta con los tipos de actividades

Highcharts.chart("container2", {
  chart: {
    type: "pie",
  },
  title: {
    text: "Distribución de tipos de actividades",
    },
  series: [
    {
      name: "Cantidad",
      data: [],
    },
  ],  
});

fetch("/get-tipo-actividades-data")
    .then((response) => response.json())
    .then((data) => {
        const parsedData = data.map((item) => ({
            name: item.tipo,
            y: item.count,
        }));

        // Get the chart by ID
        const chart = Highcharts.charts.find(
            (chart) => chart && chart.renderTo.id === "container2"
        );
        chart.update({
            series: [{
                data: parsedData
            }]
        });
    })
    .catch((error) => console.error("Error:", error));


// Tercer grafico: gráfico de barras con el número de actividades por comuna

Highcharts.chart("container3", {
    chart: {
        type: "column",
    },
    plotOptions: {
        column: {
            colorByPoint: true,
        },
    },
    title: {
        text: "Número de actividades por comuna",
    },
    xAxis: {
        title: { text: "Comuna" },
        type: "category",
    },
    yAxis: { 
      title: { text: "Número de actividades" },
    },
    series: [
        {
            name: "Data",
            data: [],
        },
    ],
});

fetch("/get-comunas-data")
    .then((response) => response.json())
    .then((data) => {
        const parsedData = data.map((item) => ({
            name: item.comuna,
            y: item.count,
        }));

        // Get the chart by ID
        const chart = Highcharts.charts.find(
            (chart) => chart && chart.renderTo.id === "container3"
        );
        chart.update({
            series: [{
                data: parsedData
            }]
        });
    })
    .catch((error) => console.error("Error:", error));
