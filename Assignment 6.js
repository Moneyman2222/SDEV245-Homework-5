//6.
//  app.get('/user', (req, res) => {
       // Directly trusting query parameters can lead to NoSQL injection
//     db.collection('users').findOne({ username: req.query.username }, (err, user) => {
//         if (err) throw err;
//         res.json(user);
//     });
// });

//The flaw in this code is that it can be attacked by MongoDB injections, 
// In line 4 the code passes user input into the MongoDB query without any validation or sanitization.

const username = req.query.username;
if (typeof username !== 'string') {
    return res.status(400).json({error: 'invalid username'});
}