# Example scenario A: Mid-size 250-VM VMware exit

> **Illustrative example only.** The inventory, hardware and rates below are made-up sample values chosen to show how the calculators work. They are not data from any customer. Results were produced with the calculator formulas in this repository.

## Situation

A fictional mid-size organization wants to move about 250 VMs from VMware to OpenShift Virtualization. It has weekend change windows and a 25 GbE network.

| Inventory assumption | Value |
|---|---|
| VMs | 250 |
| Total VM vCPUs | 750 (average 3 per VM) |
| Total guest RAM | 1,500 GiB (average 6 GiB per VM) |
| Target worker | 64 cores / 512 GiB, usable budget 56 cores / 448 GiB after overhead |
| Growth allowance | 25% |
| Unavailable workers to tolerate | 1 |

## Step 1: Sizing (VMware to OpenShift sizing)

| Input | Conservative | Higher overcommit |
|---|---|---|
| Total VM vCPUs | 750 | 750 |
| Total guest RAM (GiB) | 1,500 | 1,500 |
| Planned vCPUs per core | 2 | 4 |
| Usable cores per worker | 56 | 56 |
| Usable GiB per worker | 448 | 448 |
| Growth allowance (%) | 25 | 25 |
| Unavailable workers | 1 | 1 |
| **Minimum workers** | **10** | **6** |
| Active for CPU / RAM | 9 / 5 | 5 / 5 |
| Limiting resource | CPU | Both |

**Decision:** the overcommit ratio drives the worker count. The SA and customer agree which ratio is acceptable for these workloads before choosing hardware, and check that the largest VM fits on one worker.

## Step 2: Spare capacity check (VM spare capacity)

Check the 10-worker design with one worker in maintenance plus one failure.

| Input | Value |
|---|---|
| Eligible workers | 10 |
| Workload growth (%) | 10 |
| Workers in maintenance / Additional failed workers | 1 / 1 |
| CPU budget / Memory budget per worker | 56 / 448 |
| Current CPU / Current memory | 375 / 1,500 |
| Extra CPU / Extra memory | 0 / 0 |

| Result | Value |
|---|---|
| Workers remaining available | 8 of 10 |
| Planned load (CPU / memory) | 412.5 / 1,650 |
| Surviving budget (CPU / memory) | 448 / 3,584 |
| Remaining (CPU / memory) | 35.5 / 1,934 |
| Status | Aggregate load fits the entered budgets |
| Arithmetic floor | 10 workers |

**Decision:** 10 workers tolerate one maintenance worker and one failure at 10% growth. Note this check used 10% growth, lower than the 25% sizing allowance; rerun with the customer's growth figure.

## Step 3: Migration wave (VMware migration wave)

One wave of 40 VMs.

| Input | 4-hour window, 6 parallel | 4-hour window, 8 parallel | 2-hour window, 6 parallel |
|---|---|---|---|
| VMs to move | 40 | 40 | 40 |
| Parallel cutovers | 6 | 8 | 6 |
| Final delta per VM (GiB) | 20 | 20 | 20 |
| Measured MiB/s per VM | 60 | 60 | 60 |
| Other minutes per batch | 15 | 15 | 15 |
| Window (minutes) | 240 | 240 | 120 |
| Reserve (minutes) | 30 | 30 | 15 |
| **VMs within window** | **40 of 40** | **40 of 40** | **30 of 40** |
| Time per batch | 20.69 min | 20.69 min | 20.69 min |
| Full wave with reserve | 174.83 min | 133.45 min | 159.83 min |

**Decision:** a 40-VM wave fits a 4-hour window; a 2-hour window holds about 30 VMs at 6 parallel cutovers. About 250 VMs means roughly seven 40-VM waves, adjusted for application dependencies.

## Step 4: Live migration network (Live migration bandwidth)

| Input | Value |
|---|---|
| Concurrent VMs | 4 |
| Memory per VM (GiB) | 16 |
| Dirty rate per VM (MiB/s) | 20 |
| Target duration (minutes) | 10 |
| Usable link (%) | 80 |
| Link speed (Gbps) | 25 |

| Result | Value |
|---|---|
| Required link | 1.99 Gbps |
| Target | Within budget |

**Decision:** a 25 GbE link leaves ample room for four concurrent live migrations of this size. Memory-only estimate; disk traffic is excluded.

## Step 5: Upgrade planning (OpenShift upgrade window)

| Input | Value |
|---|---|
| Workers in pool / per batch | 10 / 2 |
| Minutes per batch | 20 |
| Control plane and operators / Validation / Reserve (min) | 60 / 20 / 30 |
| Window (min) | 240 |

| Result | Value |
|---|---|
| Planned duration | 210 min |
| Time remaining | 30 min |

**Decision:** one upgrade hop fits a 4-hour window with 30 minutes to spare.

## Storage follow-up

This kit has no storage calculator. Collect usable capacity, expected IOPS and throughput, snapshot and backup needs, and the storage replication or failure tolerance the customer requires, then size storage separately.
