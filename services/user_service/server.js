import express from "express";

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3001;
const INSTANCE_ID = process.env.INSTANCE_ID || "user-service-1";

app.get("/users/:id", (req, res) => {
  const userId = req.params.id;

  res.json({
    id: userId,
    name: "Mahesh",
    service: "User Service",
    instance: INSTANCE_ID,
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "healthy",
    instance: INSTANCE_ID,
  });
});

app.listen(PORT, () => {
  console.log(`${INSTANCE_ID} running on port ${PORT}`);
});
