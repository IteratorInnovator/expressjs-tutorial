import express from "express";
import routes from "./routes/index.mjs";
import { mockUsers } from "./utils/constants.mjs";
import { loggingMiddleware } from "./utils/middleware.mjs";
import cookieParser from "cookie-parser";
import session from "express-session";
import passport from "passport";
import mongoose from "mongoose";
import MongoStore from "connect-mongo";
// import "./strategies/local-strategy.mjs";
import "./strategies/discord-strategy.mjs";

const app = express();

mongoose
    .connect("mongodb://127.0.0.1/express_tutorial")
    .then(() => console.log("Connected to database"))
    .catch((err) => { console.log(`Error: ${err}`) });
    
// Use middlewares
app.use(express.json());
app.use(cookieParser("helloworldsecret"));
app.use(
    session({
        secret: "harry the dev",
        saveUninitialized: false, // force a session that is "uninitialized" to be saved to the store; affects a new session object
        resave: false, // force a session to be saved even if it was not modified; affects an existing session object
        cookie: {
            maxAge: 60000 * 60, // 60000 milliseconds = 1 minute
        },
        store: MongoStore.create({
            client: mongoose.connection.getClient()
        })
    })
);
app.use(passport.initialize());
app.use(passport.session());
app.use(loggingMiddleware);

// Use routes
app.use(routes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Running on Port ${PORT}`);
});
