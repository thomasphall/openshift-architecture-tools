# Example scenario B: Enterprise 1,000-VM virtualization with OpenShift Data Foundation

> **Illustrative example only.** The inventory, hardware and rates below are made-up sample values chosen to show how the calculators work. They are not data from any customer. Results were produced with the calculator formulas in this repository.

## Situation

A fictional enterprise plans to move about 1,000 VMs to OpenShift Virtualization with OpenShift Data Foundation (ODF) for VM storage. It runs larger VMs and wants maintenance plus one failure tolerated.

| Inventory assumption | Value |
|---|---|
| VMs | 1,000 |
| Total VM vCPUs | 3,200 |
| Total guest RAM | 9,600 GiB |
| Target worker | 64 cores / 1 TiB, usable budget 56 cores / 896 GiB after overhead |
| Growth allowance | 20% |
| Unavailable workers to tolerate | 2 |

## Step 1: Sizing (VMware to OpenShift sizing)

| Input | 2 vCPUs per core | 3 vCPUs per core |
|---|---|---|
| Total VM vCPUs | 3,200 | 3,200 |
| Total guest RAM (GiB) | 9,600 | 9,600 |
| Planned vCPUs per core | 2 | 3 |
| Usable cores per worker | 56 | 56 |
| Usable GiB per worker | 896 | 896 |
| Growth allowance (%) | 20 | 20 |
| Unavailable workers | 2 | 2 |
| **Minimum workers** | **37** | **25** |
| Active for CPU / RAM | 35 / 13 | 23 / 13 |
| Limiting resource | CPU | CPU |

**Decision:** CPU limits the design in both cases. The overcommit ratio changes the worker count by 12, so it is the key assumption to agree with the customer and to validate with performance data.

For a converged ODF deployment, storage services also consume CPU and memory on the workers. Those are not modeled here; reduce the usable per-worker budgets to account for them, or plan separate storage nodes, following the ODF sizing guidance.

## Step 2: Spare capacity with migration load (VM spare capacity)

Using the 3-vCPU-per-core design of about 25 workers, plus temporary migration load.

| Input | 26 workers | 28 workers |
|---|---|---|
| Eligible workers | 26 | 28 |
| Workload growth (%) | 15 | 15 |
| Workers in maintenance / Additional failed workers | 1 / 1 | 1 / 1 |
| CPU budget / Memory budget per worker | 56 / 896 | 56 / 896 |
| Current CPU / Current memory | 1,100 / 9,600 | 1,100 / 9,600 |
| Extra CPU / Extra memory (migration) | 32 / 256 | 32 / 256 |

| Result | 26 workers | 28 workers |
|---|---|---|
| Workers remaining available | 24 of 26 | 26 of 28 |
| Planned load (CPU / memory) | 1,297 / 11,296 | 1,297 / 11,296 |
| Surviving budget (CPU / memory) | 1,344 / 21,504 | 1,456 / 23,296 |
| Remaining CPU | 47 | 159 |
| Status | Aggregate load fits the entered budgets | Aggregate load fits the entered budgets |
| Arithmetic floor | 26 workers | 26 workers |

**Decision:** 26 workers is the arithmetic floor once migration load is included. 28 workers leaves more CPU margin (159 vs 47 CPU units) for the customer to weigh against cost.

## Step 3: Migration waves (VMware migration wave)

| Input | 100-VM wave | 150-VM wave |
|---|---|---|
| VMs to move | 100 | 150 |
| Parallel cutovers | 12 | 15 |
| Final delta per VM (GiB) | 40 | 40 |
| Measured MiB/s per VM | 80 | 80 |
| Other minutes per batch | 20 | 20 |
| Window (minutes) | 360 | 360 |
| Reserve (minutes) | 45 | 45 |
| **VMs within window** | **100 of 100** | **150 of 150** |
| Time per batch | 28.54 min | 28.54 min |
| Full wave with reserve | 301.8 min | 330.34 min |

**Decision:** with 12 to 15 parallel cutovers, 100 to 150 VMs fit a 6-hour window. At 100 VMs per wave, about 1,000 VMs takes roughly 10 waves; application groups and dependencies set the real wave boundaries.

## Step 4: Live migration network (Live migration bandwidth)

| Input | 25 Gbps link | 100 Gbps link |
|---|---|---|
| Concurrent VMs | 8 | 8 |
| Memory per VM (GiB) | 32 | 32 |
| Dirty rate per VM (MiB/s) | 50 | 50 |
| Target duration (minutes) | 15 | 15 |
| Usable link (%) | 80 | 80 |
| Link speed (Gbps) | 25 | 100 |
| **Required link** | **7.25 Gbps** | **7.25 Gbps** |
| At current speed | 2.21 min | 0.48 min |
| Target | Within budget | Within budget |

**Decision:** eight concurrent live migrations of 32 GiB VMs need about 7.25 Gbps, so a 25 GbE migration network is sufficient on this memory-only estimate. Storage replication and migration disk traffic are separate and must be checked against the storage network.

## Step 5: Upgrade planning (OpenShift upgrade window)

| Input | 3 per batch | 4 per batch |
|---|---|---|
| Workers in pool | 26 | 26 |
| Workers per batch | 3 | 4 |
| Minutes per batch | 25 | 25 |
| Control plane and operators (min) | 75 | 75 |
| Validation (min) | 30 | 30 |
| Reserve (min) | 45 | 45 |
| Window (min) | 480 | 480 |
| **Planned duration** | **375 min** | **325 min** |
| Worker batches | 9 | 7 |
| Time remaining | 105 min | 155 min |

**Decision:** one hop fits an 8-hour window with either batch size. Larger batches need enough spare capacity to drain more workers at once; check with the spare capacity calculator.

## Storage follow-up (ODF)

Collect usable VM disk capacity, IOPS and throughput profile, replica count or erasure coding choice, snapshot and backup retention, and failure domains. Size ODF separately with Red Hat's ODF sizing guidance, and feed the storage overhead back into the per-worker budgets above.
