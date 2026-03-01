// Scalability


// Verical Scalling
import express from "express";

import cluster from "cluster";
import os from "os";

const app = express();

app.get("/", (req, res) => {
    res.send("Hello");
});



// scale horizontally



if (cluster.isPrimary) {
    const numCPUs = os.cpus().length;
    for (let i = 0; i < numCPUs; i++) {
        cluster.fork();
    }
} else {
    // start server
    app.listen(3000, () => {
        console.log("hell")
    });
}