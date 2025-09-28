//1. 

//  app.get('/profile/:userId', (req, res) => {
//      User.findById(req.params.userId, (err, user) => {
//          if (err) return res.status(500).send(err);
//          res.json(user);
//      });
//  });

// The main security flaw is SQL injection Vulnerability, The User.findById(req.params.userId,...) call 
// by using userID parameters is causes the code to suseptible to SQL injection attacks.

const {param, validationResult} = require('express-validator');

app.get('/profile/:userid', param(userId).isMongold().escape(), async (req,res) => {
    try{
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ error: 'invalid user ID'});
        }

        const user = await User.findById(req.param.userId, {
            password: 0, resetToken: 0, __v: 0
        });
    
        if (!user){
            return res.status(404).json({error:'User not found'});
        }
        
            res.json(user);
        } catch (err) {
            res.status(500).json({error: 'Server error'})
        }
    }
);