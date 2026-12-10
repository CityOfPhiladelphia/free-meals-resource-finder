export default {
  id: 'covid-free-meals',
  type: 'http-get',
  dependent: 'none',
  resettable: false,
  url: 'https://api-prod.phila.gov/databridge-api/v1/get',
  options: {
    params: {
      table: 'free_meal_sites',
      // the table also holds permanently closed sites
      where: "status='Active'",
      // set from .env.local for local dev and from a GitHub secret in the deploy workflows
      client_id: import.meta.env.VITE_GATEWAY_CLIENT_ID,
    },
    // moves the gateway's features to where pinboard reads them
    success: function(data) {
      data.features = data.data.features;
    },
  },
};
