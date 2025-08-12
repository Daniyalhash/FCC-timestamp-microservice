// index.js
// where your node app starts

// init project
var express = require('express');
var app = express();

// enable CORS (https://en.wikipedia.org/wiki/Cross-origin_resource_sharing)
// so that your API is remotely testable by FCC 
var cors = require('cors');
app.use(cors({optionsSuccessStatus: 200}));  // some legacy browsers choke on 204

// http://expressjs.com/en/starter/static-files.html
app.use(express.static('public'));

// http://expressjs.com/en/starter/basic-routing.html
app.get("/", function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});
const isInvalidDate = (d) => d.toUTCString() === "Invalid Date";

/**
 * GET /api
 * return current time
 */
app.get('/api', (req, res) => {
  const now = new Date();
  res.json({
    unix: now.getTime(),
    utc: now.toUTCString()
  });
});

/**
 * GET /api/:date?
 * If :date is digits only => treat as unix ms timestamp
 * Else try to parse as date string
 * If missing => handled by /api route above (or you can allow undefined here)
 */
app.get('/api/:date?', (req, res) => {
  const { date } = req.params;

  // If no date param (should be handled by /api), but handle defensively:
  if (!date) {
    const now = new Date();
    return res.json({ unix: now.getTime(), utc: now.toUTCString() });
  }

  let parsedDate;
  // If date only contains digits, treat as unix milliseconds (or seconds depending on tests)
  // FreeCodeCamp expects milliseconds if using the test dataset; many examples use milliseconds.
  if (/^\d+$/.test(date)) {
    // convert to number first (milliseconds)
    parsedDate = new Date(Number(date));
  } else {
    parsedDate = new Date(date);
  }

  if (isInvalidDate(parsedDate)) {
    return res.json({ error: 'Invalid Date' });
  }

  return res.json({
    unix: parsedDate.getTime(),
    utc: parsedDate.toUTCString()
  });
});


// Listen on port set in environment variable or default to 3000
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});
