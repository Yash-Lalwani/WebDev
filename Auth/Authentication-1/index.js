/**
 * This is the 1 security Guard and 1 diary approach.
 * 
 * Con: This is not at all scalable because in real life we need multiple servers to handle load,
 * but for this approach you cannot have multiple servers because while sighning up if the server 1
 * gave you a token. and then in the next post request you provided that token to get your data,
 * but maybe the req goes to server 2, and server 2 does not have your token, server 1 has it, so it
 * can't verify you. That's why you can only have one server for this approach which is not scalable.
 */

import express from "express";

const app = express();
const PORT = 8000;

const DIARY =  {};
const EMAILS = new Set();

app.use(express.json());

app.post("/signup", (req, res) => {
    const {name, email, password} = req.body;
    if (EMAILS.has(email)) {
        return res.status(400).json({ error: "email already taken"});
    }

    // Create a token for user
    const token = `${Date.now()}`;

    // Do a diary entry
    DIARY[token] = { name, email, password };
    EMAILS.add(email);

    return res.json({ status: 'success', token });
});

app.post("/me", (req, res) => {
    const { token } = req.body;
    if (!token) {
        return res.status(400).json({ error: 'Missing token'});
    }

    if (!(token in DIARY)) {
        return res.status(400).json({ error: 'invalid token'});
    }

    const entry = DIARY[token];
    return res.json({ data: entry });
})

app.listen(PORT, () => console.log(`Server started on PORT ${PORT}`));