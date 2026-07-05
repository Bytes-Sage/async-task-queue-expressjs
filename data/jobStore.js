import { sleep } from "../utils/sleep";

const jobs = [
  { id: 1, role: "Senior Engineer", staff_name: "David", durationMs: "5000" },
  { id: 2, role: "Junior Developer", staff_name: "John", durationMs: "5000" },
  { id: 3, role: "Product Manager", staff_name: "Joy", durationMs: "6000" },
];
// const newJ
export async function getJob(id) {
  await sleep(300);
  return jobs.find((j) => j.id === Number(id)) ?? null;
}

export async function createJob(newJob) {
  await sleep(350);

  const lastId = jobs.length > 0 ? jobs[jobs.length - 1].id : 0;
  const jobWithId = { id: lastId + 1, ...newJob };

  jobs.push(jobWithId);
  return jobWithId;
}

export async function getAllJobs() {
  await sleep(200);
  return jobs;
}

export async function updateJobs(id, updates) {
  await sleep(300);

  const job = jobs.find((j) => j.id === Number(id));
  if (!job) return null;

  Object.assign(job, updates);

  return job;
}
