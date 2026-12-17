# SA Customer Guide: Discovery and Workshop Field Guide

A reusable guide for Red Hat Solutions Architects running the [OpenShift Virtualization & Platform Planning Kit](../README.md) with customers. It covers which calculator to use in which meeting, what to ask the customer for beforehand, and how to read and export the results.

The calculators are planning estimates built from the customer's own measurements. They do not replace vendor sizing tools, support statements or performance testing.

## Before any meeting

- Decide which stage of the engagement you are in (discovery, sizing and cost, migration waves, architecture, day-2 operations).
- Send the customer the input request for that stage (below) a few days ahead.
- If the customer site has no internet access, bring a clone of this repository on a laptop and open `index.html` (see [offline-run.md](offline-run.md)).
- Start from the closest [worked example](../examples/) if the customer has not sent data yet, and say clearly that the example numbers are illustrative.

## Meeting plan

| Meeting | Goal | Calculators to run | Customer inputs needed beforehand |
|---|---|---|---|
| Discovery / current-state review | Understand the estate and find data gaps | VM spare capacity, if OpenShift already hosts VMs | Current worker count and size, current VM load, planned maintenance and failure tolerance |
| Sizing workshop | Agree a target worker count and hardware profile | VMware to OpenShift sizing, then VM spare capacity | RVTools export (vInfo, vCPU, vHost sheets), growth expectations, hardware candidates |
| Cost discussion for AI services | Compare token-based cost options | AI inference cost | Request volume, average input and output tokens, candidate price lists |
| Migration planning workshop | Build waves and windows | VMware migration wave, Live migration bandwidth | VM list per application group, change-window length, measured copy throughput, dependencies |
| Architecture deep dive | Size migration network and GPU platform | Live migration bandwidth, GPU capacity | Network link speeds, VM memory sizes and write rates, model sizes, GPU models and memory |
| Operations review | Plan upgrades and maintenance | OpenShift upgrade window, VM spare capacity | Measured upgrade and drain times, maintenance window, worker pool sizes |

## Input requests by calculator

### 1. VM spare capacity
Live: [spare capacity guide](https://thomasphall.github.io/posts/openshift-virtualization-spare-capacity/#try-the-capacity-calculator)

Ask for:
- Eligible workers in the pool (run one scenario per worker pool).
- CPU budget and memory budget per worker, after platform commitments and operating margin.
- Current aggregate VM planning load for CPU and memory: for each resource, the larger of total effective requests and representative concurrent demand, including VM overhead.
- Workload growth (%).
- Workers in maintenance and additional failed workers the customer wants to tolerate.
- Additional temporary load (migration, import or recovery work on surviving workers).

Use a consistent CPU unit across all fields.

### 2. VMware to OpenShift sizing
Live: [Tools & Calculators](https://thomasphall.github.io/tools/), choose **VMware to OpenShift sizing**

Ask for:
- RVTools export, or totals for VM vCPUs and guest RAM (GiB) across the VMs in scope.
- Usable cores and usable memory per target worker, after deducting platform and VM overhead.
- Planned vCPUs per core (overcommit ratio) the customer is comfortable with.
- Growth allowance (%) and the number of unavailable workers to tolerate (maintenance plus failure).
- Largest VM (vCPU and RAM), to check it fits on one worker. The calculator does not check this.

### 3. VMware migration wave
Live: [Tools & Calculators](https://thomasphall.github.io/tools/), choose **VMware migration wave**

Ask for:
- VMs in the wave, grouped so dependent VMs move together.
- How many cutovers can run in parallel.
- Final delta per VM (GiB) after the initial copies, and measured MiB/s per VM.
- Other minutes per batch: shutdown, conversion, boot and application checks.
- Change-window length and the reserve kept for rollback or overruns.

Pair with the [24-point production readiness checklist](https://thomasphall.github.io/assets/downloads/openshift-virtualization-production-readiness.xlsx) and the [pre-copy timing walkthrough](https://thomasphall.github.io/posts/vmware-precopy-rosa-cutover/).

### 4. Live migration bandwidth
Live: [Tools & Calculators](https://thomasphall.github.io/tools/), choose **Live migration bandwidth**

Ask for:
- Concurrent live migrations expected.
- Memory per VM (GiB) and dirty (write) rate per VM (MiB/s).
- Target duration per migration (minutes).
- Usable share of the link (%) and the planned link speed (Gbps), for example a dedicated migration network.

### 5. GPU capacity
Live: [Tools & Calculators](https://thomasphall.github.io/tools/), choose **GPU capacity**

Ask for:
- Serving replicas required at peak.
- Peak GPU memory per replica (GiB), from a benchmark or model estimate.
- GPU model and usable memory per GPU (GiB).
- GPUs per replica (tensor-parallel width) and allowed replicas per GPU group (sharing or MIG profile, only if tested).
- GPUs per host and spare hosts.

### 6. OpenShift upgrade window
Live: [Tools & Calculators](https://thomasphall.github.io/tools/), choose **OpenShift upgrade window**

Ask for:
- Workers in the pool and workers per batch (respecting disruption budgets and available capacity).
- Measured minutes per batch, including drains and reboots.
- Control plane and operator upgrade time, validation time and reserve.
- Maintenance window length. Plan one upgrade hop and one pool at a time.

### 7. AI inference cost
Live: [Tools & Calculators](https://thomasphall.github.io/tools/), choose **AI inference cost**

Ask for:
- Requests per day and days in the period.
- Average input and output tokens per request.
- Price per million input and output tokens from the candidate provider or internal chargeback model. Use effective rates if caching applies.

## Running the session

1. Open the calculator and read the sample values aloud so the customer knows they are placeholders.
2. Enter the customer's numbers. If a value is unknown, agree a range and run the low and high ends.
3. Change one assumption at a time (overcommit ratio, parallel cutovers, growth) and note which one moves the result most.
4. Read "How this estimate works" together so the assumptions are visible.
5. Write down follow-ups the calculator does not cover: placement constraints, largest VM, storage performance, network design, support matrices.

## Interpreting and exporting results

- **Download estimate** (dropdown calculators) saves a text file named `openshift-<calculator>.txt` with the calculator name, every input, every result and the assumptions note. Attach it to the meeting notes.
- **VM spare capacity** shows a status line, a table of planned load, surviving budget and remaining capacity, and an arithmetic floor for the worker count. It has no download button; copy the table into your notes.
- Treat a "shortfall", "Window shortfall" or "More bandwidth needed" result as a prompt to discuss options (add workers, lengthen the window, add bandwidth), not as a final verdict.
- Inputs stay in the browser page and are not saved or sent anywhere.

## After the meeting

- Send the exported estimates and a short list of decisions and open questions.
- Record which inputs were measured and which were assumed.
- For the next stage, send the input request from the table above.
