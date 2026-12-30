const fs = require('fs');
['index.html', 'privacy.html'].forEach(function (f) {
  let s = fs.readFileSync(f, 'utf8');
  s = s.replace(
    'The browser stores the user\'s theme choice and a small version/welcome indicator in local browser storage. Financial records are not intentionally stored in local browser storage by the current client code.',
    'The browser also keeps a compressed local safety copy of the user\'s records (browser storage, capped at 1 MB) so the user can restore their data if the spreadsheet is ever deleted. This copy never leaves the user\'s browser.'
  );
  s = s.replace(
    "Depending on the features a user chooses to use",
    "Depending on the features a user chooses to use"
  );
  fs.writeFileSync(f, s);
});
console.log('privacy text updated');
