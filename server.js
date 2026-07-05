import express from "express";
import { requestLogger } from "./middleware/requestLogger.js";
import { responseTimer } from "./middleware/responseTimer.js";
import { getJob, getAllJobs, createJob, updateJobs } from "./data/jobStore.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(requestLogger);
app.use(responseTimer);

//GET
app.get("/jobs", async (req, res) => {
  try {
    const jobs = await getAllJobs();
    res.json(jobs);
  } catch {
    console.error(err);
    res.status(500).json({ error: "Somenthing went wrong" });
    //
  }
});

//GET
app.get("/jobs/:id", async (req, res) => {
  try {
    const job = await getJob(req.params.id);
    if (!jobs) {
      return res.status(404).json({ error: "Jobs not found" });
    }
    res.json(job);
  } catch {
    //
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.post("/jobs", async (req, res) => {
  try {
    const { role, staff_name, durationMs } = req.body;

    if (!role || !staff_name || !durationMs) {
      return res.status(400).json({
        error: "role, staff_name and durationMs are all required ",
      });
    }

    if (typeof durationMs !== "number" || durationMs <= 0) {
      return res.status(400).json({
        error: "durationMs must be positive number",
      });
    }
    const created = await createJob({ role, staff_name, durationMs });

    res.status(201).json(created);

    setTimeout(async () => {
      await updateJobs(created.id, { status: "done" });
      console.log(`[JOB ${created.id}] status flipped to done`);
    }, durationMs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.patch("/jobs/:id", async (react, res) => {
  try {
    const updated = await updateJobs(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ error: "Job not found" });
    }
    res.json(updated);
  } catch (err) {
    console.error(err);
    (res, status(500).json({ error: "Something went wrong" }));
  }
});

app.listen(PORT, () => {
  console.log(`Server listening at http://localhost:${PORT}`);
});
